import {test, expect, type Page} from '@playwright/test';
import { describe } from 'node:test';

test.describe('Test Suit', () => {
    test.beforeEach(() => {
        // test.fixme();  // Isto skipnuva cel test kako skip
    });

                                       // Tagovi
    test.only('Use baseURL from Config',{tag: ['@reggresion', '@sprint1', '@XVY-0001']}, async ({page}) => { 
         await page.goto('/');
    })

    /* koga ranuvame testovi so tagovi vo konzola pisuvame:
        npx playwright test --grep '@sprint1'  (imeto na tagot treba da e vo navodnici)
        
        Ako mi se tagovite vo dvata testa togas kje mi se izbrsat 2ta testa, ako tagot mi e na eden test
        togas kje mi se izbrsi samo edniot test*/

    test('Use baseURL from Config 2',{tag: ['@reggresion', '@sprint1', '@XVY-0001']}, async ({page}) => {
         await page.goto('/');


    // test.skip('Use baseURL from Config 2', async ({page}) => {
    //  await page.goto('/');
    })
}) 
