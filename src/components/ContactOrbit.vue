<template>
  <div class="contact-orbit flex flex-center" aria-hidden="true">
    <div class="orbit-glow" />
    <div class="orbit-ring orbit-ring--outer"><i /></div>
    <div class="orbit-ring orbit-ring--middle"><i /></div>
    <div class="orbit-ring orbit-ring--inner"><i /></div>
    <div class="orbit-core flex flex-center">
      <svg viewBox="0 0 96 96" width="104" height="104" fill="none">
        <defs>
          <linearGradient
            id="signal-gradient"
            x1="0"
            y1="0"
            x2="96"
            y2="96"
            gradientUnits="userSpaceOnUse"
          >
            <stop stop-color="#e9d5ff" />
            <stop offset=".55" stop-color="#a78bfa" />
            <stop offset="1" stop-color="#38bdf8" />
          </linearGradient>
        </defs>
        <path
          d="M13 24 82 12 64 81 44 57 29 68 30 43Z"
          fill="#7c3aed"
          fill-opacity=".22"
          stroke="url(#signal-gradient)"
          stroke-width="3.5"
          stroke-linejoin="round"
        />
        <path
          d="m30 43 52-31-38 45m-14-14-17-19"
          stroke="url(#signal-gradient)"
          stroke-width="3"
          stroke-linejoin="round"
        />
        <path
          d="M11 54H3m15 12H8m17 12H14"
          stroke="#38bdf8"
          stroke-width="3"
          stroke-linecap="round"
        />
      </svg>
    </div>
  </div>
</template>
<style scoped>
.contact-orbit {
  position: relative;
  isolation: isolate;
  min-height: 250px;
}
.orbit-glow {
  position: absolute;
  width: 230px;
  height: 230px;
  border-radius: 50%;
  background: radial-gradient(circle, #8b5cf633, #38bdf810 48%, transparent 72%);
}
.orbit-ring {
  position: absolute;
  border: 1px solid var(--portfolio-section-line);
  border-radius: 50%;
}
.orbit-ring i {
  position: absolute;
  top: -4px;
  left: 50%;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #a78bfa;
  box-shadow: 0 0 13px #a78bfa;
}
.orbit-ring--outer {
  width: 224px;
  height: 224px;
  border-top-color: #a78bfa;
  animation: orbit-spin 14s linear infinite;
}
.orbit-ring--middle {
  width: 184px;
  height: 184px;
  border-style: dashed;
  animation: orbit-spin 22s linear infinite reverse;
}
.orbit-ring--middle i {
  background: #38bdf8;
  box-shadow: 0 0 13px #38bdf8;
}
.orbit-ring--inner {
  width: 144px;
  height: 144px;
  border-bottom-color: #38bdf8;
  animation: orbit-spin 9s linear infinite;
}
.orbit-core {
  width: 126px;
  height: 126px;
  border-radius: 50%;
  background: var(--portfolio-glass);
  animation: orbit-float 4s ease-in-out infinite;
}
@keyframes orbit-spin {
  to {
    transform: rotate(360deg);
  }
}
@keyframes orbit-float {
  50% {
    transform: translateY(-6px);
  }
}
@media (prefers-reduced-motion: reduce) {
  .orbit-ring,
  .orbit-core {
    animation: none;
  }
}
</style>
