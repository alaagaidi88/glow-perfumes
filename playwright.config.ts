import {defineConfig} from '@playwright/test';
export default defineConfig({
 testDir:'tests', timeout:60000,
 webServer:{command:'python -m http.server 8192 --bind 127.0.0.1 --directory dist/glow-perfumes/browser',url:'http://127.0.0.1:8192'},
 use:{baseURL:'http://127.0.0.1:8192',channel:process.env.CI?undefined:'chrome',viewport:{width:1440,height:960}}
})
