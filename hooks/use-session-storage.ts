"use client";

import { useEffect, useState } from 'react';

export function useSessionStorage<T>(key: string, defaultValue: T) {
    const [value, setValue] = useState<T>(defaultValue);
    const [isLoaded, setLoaded] = useState(false);

    useEffect(() => {
        try {
            const cached = sessionStorage.getItem(key);
            if (cached != null) {
                setValue(JSON.parse(cached));
            }
        } catch (error) {
            console.error(`Failed to fetch from SessionStorage. Key: [${key}]`);
        } finally {
            setLoaded(true);
        }
    }, [key]);

    const setCachedValue = (newVal: T) => {
        try { 
            setValue(newVal);
            sessionStorage.setItem(key, JSON.stringify(newVal));
        } catch (error) {
            console.error(`Failed to write to SessionStorage. Key: [${key}], Value: [${newVal}]`);
        }
    };


    const removeCachedValue = () => {
        try {
            sessionStorage.removeItem(key);
            setValue(defaultValue);
        } catch (error) {
            console.error(`Failed to remove from SessionStorage. Key: [${key}]`);
        }
    };

    return {
        value,
        setValue: setCachedValue,
        removeCachedValue,
        isLoaded
    }
}