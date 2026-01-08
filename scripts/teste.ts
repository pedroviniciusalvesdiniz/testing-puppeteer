'use server'
import puppeteer from 'puppeteer';

export default async function Teste() {

    try {
        const browser = await puppeteer.launch({});
        const page = await browser.newPage();
        await page.goto('https://cna.oab.org.br/');

        const inputName = await page.locator("#txtName").fill('Pedro Vinicius');

        await page.waitForSelector("#btnFind", {timeout: 2000}).then(() => {
            page.click("#btnFind");
        });

        const results = await page.waitForSelector("#divResult", { timeout: 2000 });

        console.log(results)
        console.log("Deu certo")

        await browser.close();
    } catch (error) {
        console.log(error)
    }
}   