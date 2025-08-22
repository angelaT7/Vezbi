import {test, expect, type Page} from '@playwright/test';
import { describe } from 'node:test';

test.describe('Test Suit', () => {
    test.beforeEach(() => {
         test.fixme();  // Isto skipnuva cel test kako skip (Annotation)
    });

                                       // Tagovi
    test.only('Use baseURL from Config',{tag: ['@reggresion', '@sprint1', '@XVY-0001']}, async ({page}) => { 
         await page.goto('/');
    })

    /* koga ranuvame testovi so tagovi vo konzola pisuvame:
        npx playwright test --grep '@sprint1'  (imeto na tagot treba da e vo navodnici)   */

    test('Use baseURL from Config 2', async ({page}) => {
         await page.goto('/');

    // test.skip('Use baseURL from Config 2', async ({page}) => {
    //  await page.goto('/');
    })
}) 


// Skip cel describe so beforeEach

// test.describe('Test Suit', () => {
//     test.beforeEach(() => {
//         test.skip();
//     });

//     test('Use baseURL from Config', async ({page}) => {
//          await page.goto('/');
//     })

//     test.skip('Use baseURL from Config 2', async ({page}) => {
//          await page.goto('/');
//     })
// })

