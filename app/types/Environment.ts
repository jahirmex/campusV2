const DIRECTUS_URL = process.env.NEXT_PUBLIC_DIRECTUS_URL || 'http://localhost:8055';
const DIRECTUS_TOKEN = process.env.NEXT_PUBLIC_DIRECTUS_TOKEN;
const MOODLE_TOKEN: string = process.env.NEXT_PUBLIC_MOODLE_TOKEN || 'default_moodle_token';
const MOODLE_URL: string = process.env.NEXT_PUBLIC_MOODLE_URL || 'http://localhost/moodle';

export {DIRECTUS_TOKEN, DIRECTUS_URL, MOODLE_TOKEN, MOODLE_URL};