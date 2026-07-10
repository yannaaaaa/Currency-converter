<template>
  <div
    style="
      min-height: 100vh;
      width: 100%;
      background: linear-gradient(135deg, #faf8f3 0%, #f7f4ed 45%, #eef7ef 100%);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      font-family: Arial, sans-serif;
      position: relative;
      overflow: hidden;
      padding: 40px 20px;
      box-sizing: border-box;
    "
  >
    <div
      style="
        position: absolute;
        top: -120px;
        right: -90px;
        width: 420px;
        height: 420px;
        background: #cfe8da;
        border-radius: 50%;
        filter: blur(70px);
        opacity: 0.55;
      "
    ></div>

    <div
      style="
        position: absolute;
        bottom: -150px;
        left: -130px;
        width: 430px;
        height: 430px;
        background: #f1dfaa;
        border-radius: 50%;
        filter: blur(90px);
        opacity: 0.35;
      "
    ></div>

    <div
      style="
        position: relative;
        z-index: 2;
        text-align: center;
        margin-bottom: 32px;
      "
    >
      <div
        style="
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 14px;
          margin-bottom: 18px;
        "
      >
        <div
          style="
            width: 52px;
            height: 52px;
            background: #10a36f;
            color: white;
            border-radius: 16px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 29px;
            font-weight: 700;
            box-shadow: 0 8px 18px rgba(16, 163, 111, 0.25);
          "
        >
          ↔
        </div>

        <h1
          style="
            margin: 0;
            font-family: Georgia, 'Times New Roman', serif;
            font-size: 36px;
            font-weight: 800;
            color: #121212;
            letter-spacing: -1px;
          "
        >
          RateMate
        </h1>
      </div>

      <p
        style="
          margin: 0 auto;
          max-width: 420px;
          color: #5f605f;
          font-size: 16px;
          line-height: 1.5;
        "
      >
        Convert currencies quickly and track your recent exchanges.
      </p>
    </div>

    <div
      style="
        position: relative;
        z-index: 2;
        width: 100%;
        max-width: 470px;
        background: rgba(255, 255, 255, 0.9);
        border: 1px solid #e8e5df;
        border-radius: 26px;
        padding: 32px 32px 26px 32px;
        box-shadow: 0 22px 50px rgba(32, 32, 32, 0.1);
        box-sizing: border-box;
      "
    >
      <h2
        style="
          margin: 0 0 24px 0;
          font-size: 24px;
          font-weight: 800;
          color: #121212;
        "
      >
        Sign in to continue
      </h2>

      <label
        style="
          display: block;
          font-size: 15px;
          font-weight: 700;
          color: #111111;
          margin-bottom: 8px;
        "
      >
        Username
      </label>

      <input
        v-model="username"
        type="text"
        placeholder="Enter username"
        style="
          width: 100%;
          height: 56px;
          border-radius: 16px;
          border: 1px solid #d9d4ca;
          background: #f4f1eb;
          padding: 0 18px;
          font-size: 17px;
          color: #121212;
          outline: none;
          box-sizing: border-box;
          margin-bottom: 18px;
        "
      />

      <label
        style="
          display: block;
          font-size: 15px;
          font-weight: 700;
          color: #111111;
          margin-bottom: 8px;
        "
      >
        Password
      </label>

      <input
        v-model="password"
        type="password"
        placeholder="Enter password"
        style="
          width: 100%;
          height: 56px;
          border-radius: 16px;
          border: 1px solid #d9d4ca;
          background: #f4f1eb;
          padding: 0 18px;
          font-size: 17px;
          color: #121212;
          outline: none;
          box-sizing: border-box;
          margin-bottom: 18px;
        "
      />

      <p
        v-if="errorMessage"
        style="
          margin: 0 0 14px 0;
          color: #b42318;
          font-size: 14px;
          font-weight: 600;
        "
      >
        {{ errorMessage }}
      </p>

      <button
        @click="login"
        style="
          width: 100%;
          height: 58px;
          border: none;
          border-radius: 16px;
          background: #10a36f;
          color: white;
          font-size: 18px;
          font-weight: 800;
          cursor: pointer;
          box-shadow: 0 14px 26px rgba(16, 163, 111, 0.22);
          margin-bottom: 18px;
        "
      >
        Sign In
      </button>

      <div
        style="
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 2px 0 18px 0;
        "
      >
        <div style="flex: 1; height: 1px; background: #e6e1d8;"></div>
        <span style="font-size: 13px; color: #8a8a8a;">or</span>
        <div style="flex: 1; height: 1px; background: #e6e1d8;"></div>
      </div>

      <button
        @click="loginWithGoogle"
        style="
          width: 100%;
          height: 56px;
          border: 1px solid #ddd8cf;
          border-radius: 16px;
          background: #ffffff;
          color: #222222;
          font-size: 16px;
          font-weight: 700;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          margin-bottom: 18px;
        "
      >
        <span
          style="
            width: 24px;
            height: 24px;
            border-radius: 50%;
            background: #ffffff;
            border: 1px solid #e0e0e0;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 800;
            color: #4285f4;
            font-size: 14px;
          "
        >
          G
        </span>
        Continue with Google
      </button>

      <div
        style="
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          color: #666666;
          font-size: 14px;
          text-align: center;
          line-height: 1.4;
        "
      >
      </div>
    </div>

   
  </div>
</template>



<script lang="ts" setup>
definePageMeta({
  middleware: 'guest',
})


const username = ref('')
const password = ref('')
const errorMessage = ref('')

const config = useRuntimeConfig()

declare global {
  interface Window {
    google: any
  }
}

useHead({
  script: [
    {
      src: 'https://accounts.google.com/gsi/client',
      async: true,
      defer: true,
    },
  ],
})

const login = () => {
  if (!username.value || !password.value) {
    errorMessage.value = 'Please enter username and password.'
    return
  }

  localStorage.setItem('ratemate_logged_in', 'true')
  localStorage.setItem('ratemate_user', username.value)

  const authCookie = useCookie('ratemate_auth')
  authCookie.value = 'true'

  navigateTo('/dashboard')
}

const loginWithGoogle = () => {
  if (!window.google) {
    errorMessage.value = 'Google login is still loading. Please try again.'
    return
  }

  const client = window.google.accounts.oauth2.initTokenClient({
    client_id: config.public.googleClientId,
    scope: 'openid email profile',
    callback: async (response: any) => {
      const userInfo = await $fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
        headers: {
          Authorization: `Bearer ${response.access_token}`,
        },
      })

      localStorage.setItem('google_user', JSON.stringify(userInfo))
      localStorage.setItem('google_token', response.access_token)
      localStorage.setItem('ratemate_logged_in', 'true')

      const authCookie = useCookie('ratemate_auth')
      authCookie.value = 'true'

      navigateTo('/dashboard')
    },
  })

  client.requestAccessToken()
}
</script>