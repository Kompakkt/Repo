import { ResourceRef, Service } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import equal from 'fast-deep-equal';
import { openDB, type IDBPDatabase } from 'idb';
import { concat, distinctUntilChanged, filter, from, map, of, switchMap, tap } from 'rxjs';

@Service()
export class CacheManagerService {
  #dbPromise: Promise<IDBPDatabase<unknown>> = openDB('kompakkt-cache', 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains('items')) {
        db.createObjectStore('items', { keyPath: 'key' });
      }
    },
  });

  async setItem<T>(key: string, value: T): Promise<IDBValidKey> {
    const db = await this.#dbPromise;
    return db.put('items', { key, value }).finally(() => {
      console.debug('Cache set for key:', key, 'Item:', value);
    });
  }

  async removeItem(key: string): Promise<void> {
    const db = await this.#dbPromise;
    return db.delete('items', key).finally(() => {
      console.debug('Cache removed for key:', key);
    });
  }

  getItem$<T>(key: string, retrievalPromise?: () => Promise<T | undefined>) {
    const cachedItem$ = from(this.#dbPromise).pipe(
      switchMap(db => from(db.get('items', key))),
      switchMap(record => of(record?.value as T | undefined)),
      tap(item => console.debug('Cache hit for key:', key, 'Item:', item)),
    );

    const freshItem$ = from(retrievalPromise ? retrievalPromise() : of(undefined)).pipe(
      filter(item => item !== undefined),
      switchMap(item =>
        from(this.#dbPromise).pipe(
          switchMap(db => from(db.put('items', { key, value: item }))),
          tap(() => console.debug('Cache updated for key:', key, 'Item:', item)),
          switchMap(() => of(item as T)),
        ),
      ),
    );

    // Emit cached item first (if exists), then fresh item (if exists)
    return concat(cachedItem$, freshItem$).pipe(
      distinctUntilChanged((prev, curr) => equal(prev, curr)),
    );
  }

  // Overload cachedResource to accept either just a retrieve method, or full rxResource options
  cachedResource<T>(
    key: () => string,
    retrieve: () => Promise<T | undefined>,
  ): ResourceRef<T | null>;
  cachedResource<T, P>(options: {
    params: () => P;
    key: (params: P) => string;
    retrieve: (params: P) => Promise<T | undefined>;
  }): ResourceRef<T | null>;
  cachedResource<T, P>(
    keyOrOptions:
      | (() => string)
      | {
          params: () => P;
          key: (params: P) => string;
          retrieve: (params: P) => Promise<T | undefined>;
        },
    retrieve?: () => Promise<T | undefined>,
  ) {
    if (typeof keyOrOptions === 'function') {
      return rxResource({
        stream: () =>
          this.getItem$<T>(keyOrOptions(), retrieve).pipe(map(v => (v === undefined ? null : v))),
      });
    }
    return rxResource({
      params: keyOrOptions.params,
      stream: ({ params }) =>
        this.getItem$<T>(keyOrOptions.key(params), () => keyOrOptions.retrieve(params)).pipe(
          map(v => (v === undefined ? null : v)),
        ),
    });
  }
}
