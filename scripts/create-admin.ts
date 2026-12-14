/**
 * One-time / on-demand admin creation.
 *
 *   npm run admin:create
 *
 * Prompts for an email and password (password input is hidden), validates
 * them, hashes the password with bcrypt, and upserts an AdminUser. No
 * credentials are ever hardcoded in source or logged.
 *
 * Non-interactive fallback (e.g. CI): if stdin is not a TTY, it reads
 * ADMIN_EMAIL and ADMIN_PASSWORD from the environment instead of prompting.
 */
import readline from 'node:readline'
import process from 'node:process'
import bcrypt from 'bcryptjs'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MIN_PASSWORD_LENGTH = 12
const BCRYPT_COST = 12

function ask(query: string): Promise<string> {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout })
  return new Promise((resolve) => {
    rl.question(query, (answer) => {
      rl.close()
      resolve(answer.trim())
    })
  })
}

// Reads a line without echoing it to the terminal (for passwords).
function askHidden(query: string): Promise<string> {
  process.stdout.write(query)
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout })
  // Suppress echo of typed characters.
  ;(rl as unknown as { _writeToOutput: (s: string) => void })._writeToOutput = () => {}
  return new Promise((resolve) => {
    rl.question('', (answer) => {
      rl.close()
      process.stdout.write('\n')
      resolve(answer)
    })
  })
}

async function main() {
  console.log('— Create / update an A3 Associates admin user —\n')
  const interactive = Boolean(process.stdin.isTTY)

  // --- Email ---
  let email: string
  if (interactive) {
    for (;;) {
      email = (await ask('Admin email: ')).toLowerCase()
      if (EMAIL_RE.test(email)) break
      console.error("  ✗ That doesn't look like a valid email. Try again.\n")
    }
  } else {
    email = (process.env.ADMIN_EMAIL ?? '').trim().toLowerCase()
    if (!EMAIL_RE.test(email)) {
      throw new Error('Non-interactive run requires a valid ADMIN_EMAIL env var.')
    }
  }

  // --- Existing user? ---
  const existing = await prisma.adminUser.findUnique({ where: { email } })
  if (existing) {
    if (interactive) {
      const confirm = (
        await ask(`An admin with ${email} already exists. Update its password? (y/N): `)
      ).toLowerCase()
      if (confirm !== 'y' && confirm !== 'yes') {
        console.log('Aborted. No changes made.')
        return
      }
    } else {
      console.log(`Admin ${email} exists — updating password (non-interactive).`)
    }
  }

  // --- Password ---
  let password: string
  if (interactive) {
    for (;;) {
      password = await askHidden(`Password (min ${MIN_PASSWORD_LENGTH} chars): `)
      if (password.length < MIN_PASSWORD_LENGTH) {
        console.error(`  ✗ Password must be at least ${MIN_PASSWORD_LENGTH} characters.\n`)
        continue
      }
      const confirm = await askHidden('Confirm password: ')
      if (password !== confirm) {
        console.error('  ✗ Passwords do not match. Try again.\n')
        continue
      }
      break
    }
  } else {
    password = process.env.ADMIN_PASSWORD ?? ''
    if (password.length < MIN_PASSWORD_LENGTH) {
      throw new Error(
        `Non-interactive run requires ADMIN_PASSWORD (min ${MIN_PASSWORD_LENGTH} chars).`,
      )
    }
  }

  const passwordHash = await bcrypt.hash(password, BCRYPT_COST)

  await prisma.adminUser.upsert({
    where: { email },
    update: { passwordHash },
    create: { email, passwordHash },
  })

  console.log(`\n✓ Admin user ${existing ? 'updated' : 'created'}: ${email}`)
  console.log('  Sign in at /admin/login')
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (err) => {
    console.error('\nError:', err instanceof Error ? err.message : err)
    await prisma.$disconnect()
    process.exit(1)
  })
