import { PROPERTIES } from '@/data/properties';

// Simulate API delay
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const api = {
    properties: {
        getAll: async () => {
            await delay(800); // Simulate network latency
            return PROPERTIES;
        },
        getById: async (id) => {
            await delay(500);
            return PROPERTIES.find(p => p.id === parseInt(id));
        }
    }
};
