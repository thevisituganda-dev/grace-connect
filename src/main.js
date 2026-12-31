
import { createClient } from '@supabase/supabase-js'
import './styles.css'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY

const supabase = createClient(supabaseUrl, supabaseKey)

document.querySelector('#app').innerHTML = `
  <header>
    <h1>GRACE CONNECT</h1>
    <p>Connected by purpose. United in Christ.</p>
  </header>

  <main>
    <section class="hero">
      <h2>YOUR TALENT. HIS PURPOSE.</h2>
      <p>Connecting young people with creative talents to serve the Lord.</p>
      <a href="#register">JOIN THE MOVEMENT</a>
    </section>

    <section id="about">
      <h2>Welcome to Grace Connect</h2>
      <p>A community of young people using their gifts, creativity and talents to glorify God.</p>
    </section>

    <section id="register">
      <h2>Become a Member</h2>
      <form id="registerForm">
        <input name="full_name" placeholder="Full name" required>
        <input name="email" type="email" placeholder="Email address" required>
        <input name="password" type="password" placeholder="Password" required minlength="6">
        <input name="confirm_password" type="password" placeholder="Confirm password" required>
        <input name="village" placeholder="Village where your church is found" required>
        <input name="district_county" placeholder="District or County" required>
        <input name="region" placeholder="Region" required>
        <input name="country" placeholder="Country" required>
        <input name="pastor_name" placeholder="Pastor's name" required>
        <button type="submit">REGISTER</button>
      </form>
      <p id="message"></p>
    </section>
  </main>
`

document.querySelector('#registerForm').addEventListener('submit', async (event) => {
  event.preventDefault()

  const form = new FormData(event.target)
  const password = form.get('password')
  const message = document.querySelector('#message')

  if (password !== form.get('confirm_password')) {
    message.textContent = 'Passwords do not match.'
    return
  }

  if (!supabaseUrl || !supabaseKey) {
    message.textContent = 'Registration is not configured yet.'
    return
  }

  message.textContent = 'Registering...'

  const { error } = await supabase.auth.signUp({
    email: form.get('email'),
    password,
    options: {
      data: {
        full_name: form.get('full_name'),
        village: form.get('village'),
        district_county: form.get('district_county'),
        region: form.get('region'),
        country: form.get('country'),
        pastor_name: form.get('pastor_name')
      }
    }
  })

  message.textContent = error
    ? error.message
    : 'Registration successful! Check your email to confirm your account.'
})
