
import sharp from 'sharp'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { mkdir, stat } from 'node:fs/promises'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rootDir = path.resolve(__dirname, '..')

const images = [
  {
    name: 'Placement Tracker',
    input: 'src/assets/images/originals/projects/placement-tracker.png',
    output: 'src/assets/images/projects/placement-tracker.webp',
    width: 1600,
    quality: 82,
  },
  {
    name: 'EduSafe-360',
    input: 'src/assets/images/originals/projects/edusafe-360.png',
    output: 'src/assets/images/projects/edusafe-360.webp',
    width: 1600,
    quality: 82,
  },
  {
    name: 'Profile',
    input: 'src/assets/images/originals/profile/profile.jpg',
    output: 'public/images/profile/profile.webp',
    width: 1000,
    quality: 86,
  },
]

async function optimizeImages() {
  console.log('\nStarting image optimization...\n')

  for (const image of images) {
    const inputPath = path.join(rootDir, image.input)
    const outputPath = path.join(rootDir, image.output)

    await mkdir(path.dirname(outputPath), { recursive: true })

    await sharp(inputPath)
      .rotate()
      .resize({
        width: image.width,
        height: image.width,
        fit: 'inside',
        withoutEnlargement: true,
      })
      .webp({
        quality: image.quality,
        effort: 6,
      })
      .toFile(outputPath)

    const originalStats = await stat(inputPath)
    const optimizedStats = await stat(outputPath)

    const originalSize = originalStats.size / 1024
    const optimizedSize = optimizedStats.size / 1024
    const reduction =
      (1 - optimizedStats.size / originalStats.size) * 100

    console.log(`✓ ${image.name}`)
    console.log(`  Original:   ${originalSize.toFixed(2)} KB`)
    console.log(`  Optimized:  ${optimizedSize.toFixed(2)} KB`)
    console.log(`  Reduction:  ${reduction.toFixed(2)}%`)
    console.log(`  Output:     ${image.output}\n`)
  }

  console.log('Image optimization completed!')
}

optimizeImages().catch((error) => {
  console.error('Image optimization failed:', error)
  process.exitCode = 1
})
