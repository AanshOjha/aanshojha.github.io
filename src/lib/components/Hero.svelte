<script lang="ts">
  import { onMount } from 'svelte';
  import { ChevronDown, Download, Mail, Github, Linkedin } from 'lucide-svelte';
  import { personalInfo, heroContent } from '../content.js';
  
  let mounted = $state(false);
  let typedText = $state('');
  
  const roles = heroContent.roles;
  let currentRoleIndex = $state(0);
  let currentCharIndex = $state(0);
  let isDeleting = $state(false);
  
  onMount(() => {
    mounted = true;
    typeWriter();
  });
  
  function typeWriter() {
    const currentRole = roles[currentRoleIndex];
    
    if (isDeleting) {
      typedText = currentRole.substring(0, currentCharIndex - 1);
      currentCharIndex--;
      
      if (currentCharIndex === 0) {
        isDeleting = false;
        currentRoleIndex = (currentRoleIndex + 1) % roles.length;
      }
    } else {
      typedText = currentRole.substring(0, currentCharIndex + 1);
      currentCharIndex++;
      
      if (currentCharIndex === currentRole.length) {
        setTimeout(() => {
          isDeleting = true;
        }, 2000);
      }
    }
    
    setTimeout(typeWriter, isDeleting ? 50 : 100);
  }
  
  function scrollToAbout() {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  }
  
  function downloadResume() {
    window.open(heroContent.resumeUrl, '_blank');
  }
</script>

<section id="home" class="min-h-screen flex items-center justify-center relative overflow-hidden pt-20 sm:pt-16">
  <!-- Background Animation -->
  <div class="absolute inset-0 opacity-20">
    <div class="absolute top-1/4 left-1/4 w-72 h-72 bg-primary-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse-slow"></div>
    <div class="absolute top-1/3 right-1/4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse-slow" style="animation-delay: 1s;"></div>
    <div class="absolute bottom-1/4 left-1/3 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse-slow" style="animation-delay: 2s;"></div>
  </div>
  
  <div class="container-max section-padding relative z-10">
    <div class="text-center">
      <!-- Profile Image -->
      <div class="mb-8 {mounted ? 'animate-bounce-in' : 'opacity-0'}">
        <div class="w-32 h-32 sm:w-40 sm:h-40 mx-auto rounded-full bg-gradient-to-r from-primary-500 to-purple-600 p-1">
          <div class="w-full h-full rounded-full bg-dark-800 flex items-center justify-center overflow-hidden">
            <img src={heroContent.profileImage} alt={heroContent.name} class="w-full h-full object-cover rounded-full" />
          </div>
        </div>
      </div>
      
      <!-- Main Title -->
      <h1 class="text-4xl sm:text-6xl lg:text-7xl font-bold mb-4 {mounted ? 'animate-slide-up' : 'opacity-0'}" style="animation-delay: 0.2s;">
        {heroContent.greeting} <span class="gradient-text">{heroContent.name}</span>
      </h1>
      
      <!-- Typed Role -->
      <div class="text-xl sm:text-2xl lg:text-3xl text-gray-300 mb-8 h-10 {mounted ? 'animate-slide-up' : 'opacity-0'}" style="animation-delay: 0.4s;">
        {heroContent.rolePrefix} <span class="text-primary-400 font-semibold">{typedText}</span><span class="animate-pulse">|</span>
      </div>
      
      <!-- Description -->
      <p class="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto mb-12 leading-relaxed {mounted ? 'animate-slide-up' : 'opacity-0'}" style="animation-delay: 0.6s;">
        {heroContent.description}
      </p>
      
      <!-- CTA Buttons -->
      <div class="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 {mounted ? 'animate-slide-up' : 'opacity-0'}" style="animation-delay: 0.8s;">
        <button onclick={downloadResume} class="btn-primary">
          <Download size={20} />
          &nbsp;{heroContent.buttons.resume}
        </button>
        <a href="mailto:{personalInfo.email}" class="btn-secondary">
          <Mail size={20} />
          &nbsp;{heroContent.buttons.contact}
        </a>
      </div>
      
      <!-- Social Links -->
      <div class="flex flex-wrap justify-center gap-4 sm:gap-6 mb-16 {mounted ? 'animate-slide-up' : 'opacity-0'}" style="animation-delay: 1s;">
        <a 
          href={personalInfo.github} 
          target="_blank" 
          rel="noopener noreferrer"
          class="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-300 transform hover:scale-110"
          title="GitHub"
        >
          <Github size={24} />
        </a>
        <a 
          href={personalInfo.linkedIn} 
          target="_blank" 
          rel="noopener noreferrer"
          class="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-300 transform hover:scale-110"
          title="LinkedIn"
        >
          <Linkedin size={24} />
        </a>
        <a 
          href={personalInfo.leetcode} 
          target="_blank" 
          rel="noopener noreferrer"
          class="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-300 transform hover:scale-110"
          title="LeetCode"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z"/>
          </svg>
        </a>
        <a 
          href={personalInfo.youtube} 
          target="_blank" 
          rel="noopener noreferrer"
          class="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-300 transform hover:scale-110"
          title="YouTube"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
          </svg>
        </a>
        <a 
          href={personalInfo.hashnode} 
          target="_blank" 
          rel="noopener noreferrer"
          class="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-300 transform hover:scale-110"
          title="Hashnode"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <path d="M22.351 8.019l-6.37-6.37a5.63 5.63 0 0 0-7.962 0l-6.37 6.37a5.63 5.63 0 0 0 0 7.962l6.37 6.37a5.63 5.63 0 0 0 7.962 0l6.37-6.37a5.63 5.63 0 0 0 0-7.962zM12 15.953a3.953 3.953 0 1 1 0-7.906 3.953 3.953 0 0 1 0 7.906z"/>
          </svg>
        </a>
        <a 
          href={personalInfo.devto} 
          target="_blank" 
          rel="noopener noreferrer"
          class="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-300 transform hover:scale-110"
          title="DEV Community"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <path d="M7.42 10.05c-.18-.16-.46-.23-.84-.23H6l.02 4.36h.56c.41 0 .71-.07.9-.21.19-.15.3-.43.3-.85v-2.19c0-.42-.11-.7-.36-.88z M0 3.75v16.5c0 .96.79 1.75 1.75 1.75h20.5c.96 0 1.75-.79 1.75-1.75V3.75C24 2.79 23.21 2 22.25 2H1.75C.79 2 0 2.79 0 3.75zm10.93 11.08c-.46.36-1.11.53-1.93.53H4.44V8.65h4.63c.8 0 1.43.17 1.88.51.46.34.68.86.68 1.55v1.92c0 .7-.23 1.21-.7 1.58zm5.95-.53h-2.31v1.68h2.62v1.17h-4.04V8.65h4.04v1.17h-2.62v1.54h2.31v1.19zm4.68-5.65h-1.4l-1.78 6.83h-1.42l-1.77-6.83h1.4l1.09 4.88 1.1-4.88h1.36l1.1 4.88 1.09-4.88z"/>
          </svg>
        </a>
        <a 
          href="mailto:{personalInfo.email}"
          class="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-300 transform hover:scale-110"
          title="Email"
        >
          <Mail size={24} />
        </a>
      </div>
      
      <!-- Scroll Indicator -->
      <button 
        onclick={scrollToAbout}
        class="animate-bounce cursor-pointer hover:text-primary-400 transition-colors duration-300 {mounted ? 'animate-fade-in' : 'opacity-0'}" 
        style="animation-delay: 1.2s;"
      >
        <ChevronDown size={32} />
      </button>
    </div>
  </div>
</section>
