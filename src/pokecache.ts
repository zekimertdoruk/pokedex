

export class Cache{
    #cache;
    #interval;
    #reapIntervalId?: NodeJS.Timeout
    constructor(interval: number){
        this.#cache = new Map<string, CacheEntry<unknown>>()
        this.#interval = interval;
        this.#reapIntervalId = setInterval(() => this.#reap(),this.#interval);
    }

    add<T>(key: string,val: T) {
        this.#cache.set(key,{createdAt:Date.now(),val});
    }

    get<T>(key: string): T | undefined {
        return this.#cache.get(key)?.val as T | undefined;
    }

    #reap(){
        for(let [key,value] of this.#cache){
            if(Date.now() - value.createdAt > this.#interval){
                this.#cache.delete(key);
            }
        }
    }

    stopReapLoop(){
        clearInterval(this.#reapIntervalId);
        this.#reapIntervalId = undefined;
    }
}

type CacheEntry<T> = {
    createdAt: number,
    val: T,
}