// Optional, offline art production step. Requires Playwright and sharp on the build machine.
// Run sh fonts.sh once with npm access. Then set CHROMIUM to the browser executable,
// SCREEN_DIR to the target image directory and run node capture.cjs [project ...].
const { chromium } = require('playwright')
const sharp = require('sharp')
const { pathToFileURL } = require('node:url')
const fs = require('node:fs/promises')
const path = require('node:path')
const projects = process.argv.slice(2)
if (!projects.length) projects.push('orbit','parcel','shoal','fold','pip','splice')
async function run() {
  const root = path.resolve(process.env.SCREEN_DIR || 'export')
  const browser = await chromium.launch({executablePath: process.env.CHROMIUM || '/usr/bin/chromium', args:['--no-sandbox']})
  try {
    await fs.mkdir(root, {recursive:true})
    const page = await browser.newPage({ viewport:{width:1300,height:929}, deviceScaleFactor:1 })
    page.on('pageerror', err => {console.error(err); process.exitCode = 1})
    page.on('requestfailed', req => {console.error(req.url()); process.exitCode = 1})
    for (const id of projects) {
      await page.goto(pathToFileURL(path.resolve(__dirname, id+'.html')).href)
      await page.evaluate(() => document.fonts.ready)
      const png = await page.screenshot()
      console.log(id)
      for (const size of [1300,650]) {
        const name = path.join(root, 'work-'+id+'-'+size)
        const image = sharp(png).resize(size)
        await Promise.all([
          image.clone().avif({quality:72, effort:5, chromaSubsampling:'4:4:4'}).toFile(name+'.avif'),
          image.clone().webp({quality:90, effort:5, smartSubsample:true}).toFile(name+'.webp')
        ])
      }
    }
  } finally { await browser.close() }
}
run().catch(e => { console.error(e); process.exitCode=1 })
