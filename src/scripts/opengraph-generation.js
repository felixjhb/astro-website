import { join } from 'path';
import puppeteer from 'puppeteer';
import fs from 'fs'
 
const CARD_WIDTH = 1200;
const CARD_HEIGHT = 630;
 
const BLOG_CONTENT_FOLDER = 'src/blog';
const BLOG_OUTPUT_FOLDER = 'public/images/opengraph/blog';

const WORKS_CONTENT_FOLDER = 'src/works';
const WORKS_OUTPUT_FOLDER = 'public/images/opengraph/works';
 
const BASE_URL = 'http://localhost:4321';
const TIMEOUT = 5000;
 
const LIMIT = 1;
 
async function timeoutFn(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// TODO: Generate static website opengraph images.
// TODO: Generate errata opengraph images.
// TODO: Correctly use created opemgraph images in metadata tags.

const generateOpengraphCards = async (contentFolder, outputFolder, limit = LIMIT) => {
    const contentPath = join(process.cwd(), contentFolder);
    const outputPath = join(process.cwd(), outputFolder);
    
    const slugs = fs
        .readdirSync(contentPath, { withFileTypes: true })
        .filter(path => {
            const isMarkdownFile = (path) => /\.(md|mdx)$/i.test(path);
            return path.isDirectory() 
                ? ['index.md', 'index.mdx'].some(file => fs.existsSync(join(contentPath, path.name, file)))
                : path.isFile() && isMarkdownFile(path.name);
        })
        .map(path => path.name.replace(/\.(md|mdx)$/i, ''))
        .slice(0, limit);
 
    const browser = await puppeteer.launch({
        args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });
 
    console.log(`Found ${slugs.length} posts to process`);
    LIMIT && console.log(`(Limited to ${LIMIT} posts. Remove LIMIT value to process all posts)`);
 
    for (const slug of slugs) {
        const outputFile = join(outputPath, `${slug}.png`);
        
        if (fs.existsSync(outputFile)) {
            console.log(`Skipping ${slug} -  card already exists`);
            continue;
        }
 
        const url = `${BASE_URL}/opengraph?slug=${slug}`;
        
        try {
            console.log(`Generating social card for ${slug}`);
            const page = await browser.newPage();
            await page.setViewport({
                width: CARD_WIDTH,
                height: CARD_HEIGHT,
                deviceScaleFactor: 1,
            });
            
            await page.goto(url);
            await timeoutFn(TIMEOUT);
            
            await page.screenshot({
                path: outputFile,
                clip: {
                    x: 0,
                    y: 0,
                    width: CARD_WIDTH,
                    height: CARD_HEIGHT,
                },
            });
            
            console.log(`Successfully generated social card for ${slug}`);
            await page.close();
        } catch (error) {
            console.error(`Failed to generate social card for ${slug}:`, error);
        }
    }
 
    await browser.close();
    console.log('Finished generating social cards');
};

const hiddenPath = join(process.cwd(), 'src/pages/_opengraph.astro');
const visiblePath = join(process.cwd(), 'src/pages/opengraph.astro');
 
const renameAndGenerateOpengraphCards = async () => {
	try {
        fs.renameSync(hiddenPath, visiblePath);
        console.log('Starting generation of blog social cards')
        await generateOpengraphCards(BLOG_CONTENT_FOLDER, BLOG_OUTPUT_FOLDER);
        console.log('Starting generation of works social cards')
        await generateOpengraphCards(WORKS_CONTENT_FOLDER, WORKS_OUTPUT_FOLDER);
    } finally {
        fs.renameSync(visiblePath, hiddenPath);
    }
};
 
renameAndGenerateOpengraphCards().catch(console.error);