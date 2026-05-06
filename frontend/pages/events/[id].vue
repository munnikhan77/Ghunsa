<template>
  <div class="bg-[#FAFAFA] min-h-screen py-10 lg:py-16">
    <div class="web-container mx-auto px-4 sm:px-6 lg:px-[120px]">
      <div class="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8 lg:gap-12 items-start">
        
        <!-- Left Column: Main Blog Content -->
        <div class="flex flex-col gap-6">
          <!-- Hero Image -->
          <img :src="blog1" alt="Hero Image" class="w-full h-auto max-h-[450px] object-cover rounded-[24px]" />
          
          <!-- Title & Meta -->
          <div class="flex flex-col gap-4 mt-2">
            <h1 class="text-3xl sm:text-4xl lg:text-[42px] font-bold text-gray-900 leading-tight">
              Empowering Dreams: A Visit to Ghunsa School
            </h1>
            <div class="flex flex-wrap items-center gap-3">
              <!-- Date Tag -->
              <div class="bg-[#BA3572] text-white text-[13px] font-medium px-4 py-1.5 rounded-full flex items-center gap-1.5">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                March 5, 2026
              </div>
              <!-- Author Tag -->
              <div class="bg-[#BA3572] text-white text-[13px] font-medium px-4 py-1.5 rounded-full flex items-center gap-1.5">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                By admin
              </div>
            </div>
          </div>

          <!-- Blog Body -->
          <div class="text-[#5C6A7C] text-[15px] sm:text-base leading-relaxed flex flex-col gap-6 mt-2">
            <p>
              Nestled in the remote heights of the Himalayas, the Ghunsa School stands as a beacon of hope for a community where education was once a distant dream. Our recent visit revealed more than just a building; it revealed the resilient spirit of children eager to change their world.
            </p>
            <p>
              The journey to Ghunsa is not for the faint of heart. It involves three days of trekking through rugged terrain and river crossings. However, the sight of students in their crisp blue uniforms, waving from the courtyard, makes every step worth the effort. Since Meridian Impact began supporting the school in 2018, attendance has increased by 40%.
            </p>
            
            <!-- Blockquote -->
            <blockquote class="border-l-[3px] border-[#2FA4D9] pl-5 py-1 my-2">
              <p class="text-[#2FA4D9] font-semibold text-[17px] italic leading-relaxed">
                "Education here isn't just about books; it's about giving these children the tools to break the cycle of poverty that has gripped these mountains for generations."
              </p>
            </blockquote>

            <p>
              The journey to Ghunsa is not for the faint of heart. It involves three days of trekking through rugged terrain and river crossings. However, the sight of students in their crisp blue uniforms, waving from the courtyard, makes every step worth the effort. Since Meridian Impact began supporting the school in 2018, attendance has increased by 40%.
            </p>
            <p>
              The journey to Ghunsa is not for the faint of heart. It involves three days of trekking through rugged terrain and river crossings. However, the sight of students in their crisp blue uniforms, waving from the courtyard, makes every step worth the effort. Since Meridian Impact began supporting the school in 2018, attendance has increased by 40%.
            </p>
          </div>

          <!-- Leave a comment Form -->
          <!-- <div class="bg-[#F5F7FA] rounded-[32px] p-6 sm:p-10 mt-8">
            <h3 class="text-xl font-bold text-gray-900 mb-6">Leave a comment</h3>
            <form @submit.prevent class="flex flex-col gap-5">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div class="flex flex-col gap-2">
                  <label class="text-[13px] font-semibold text-gray-700">Full Name *</label>
                  <input type="text" placeholder="eg. John Doe" class="w-full bg-white border-none rounded-full px-5 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-[#2FA4D9] transition-all shadow-sm" />
                </div>
                <div class="flex flex-col gap-2">
                  <label class="text-[13px] font-semibold text-gray-700">Email Address *</label>
                  <input type="email" placeholder="eg. someone@email.com" class="w-full bg-white border-none rounded-full px-5 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-[#2FA4D9] transition-all shadow-sm" />
                </div>
              </div>
              
              <div class="flex flex-col gap-2">
                <label class="text-[13px] font-semibold text-gray-700">Website</label>
                <input type="url" placeholder="https://yourwebsite.com" class="w-full bg-white border-none rounded-full px-5 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-[#2FA4D9] transition-all shadow-sm" />
              </div>

              <div class="flex flex-col gap-2">
                <label class="text-[13px] font-semibold text-gray-700">Comment *</label>
                <textarea rows="4" class="w-full bg-white border-none rounded-[20px] px-5 py-4 text-sm focus:outline-none focus:ring-1 focus:ring-[#2FA4D9] transition-all shadow-sm resize-none"></textarea>
              </div>

              <div class="flex items-start gap-2.5 mt-2">
                <input type="checkbox" id="save-info" class="mt-1 w-4 h-4 text-[#2FA4D9] rounded border-gray-300 focus:ring-[#2FA4D9]" />
                <label for="save-info" class="text-sm text-gray-500 select-none">Save my name, email, and website in this browser for the next time I comment.</label>
              </div>

              <button type="submit" class="w-full bg-[#2FA4D9] hover:bg-[#258ab8] text-white font-semibold rounded-full py-3.5 mt-3 transition-all shadow-sm hover:shadow-md">
                Post Comment
              </button>
            </form>
          </div> -->
          <ContactForm heading="Send A Message" submitLabel="Send Message" :fields="formFields"
            @submit="onFormSubmit" />
          
        </div>

        <!-- Right Column: Sidebar -->
        <div class="flex flex-col gap-6">
          
          <!-- Search -->
          <div class="bg-white rounded-[24px] p-6 shadow-[0_2px_12px_rgba(0,0,0,0.02)] border border-gray-50">
            <h4 class="font-bold text-gray-900 mb-4 text-[15px]">Search the Journal</h4>
            <div class="relative flex items-center">
              <input type="text" placeholder="Search articles..." class="w-full bg-[#F5F7FA] border-none rounded-full py-2.5 pl-4 pr-12 text-sm focus:outline-none focus:ring-1 focus:ring-[#2FA4D9]" />
              <button class="absolute right-1 w-8 h-8 rounded-full bg-[#2FA4D9] hover:bg-[#258ab8] text-white flex items-center justify-center transition-colors">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
              </button>
            </div>
          </div>

          <!-- Categories -->
          <div class="bg-white rounded-[24px] p-6 shadow-[0_2px_12px_rgba(0,0,0,0.02)] border border-gray-50">
            <h4 class="font-bold text-gray-900 mb-4 text-[15px]">Categories</h4>
            <ul class="flex flex-col gap-3.5">
              <li v-for="cat in categories" :key="cat" class="text-[#5C6A7C] text-[13px] hover:text-[#2FA4D9] cursor-pointer transition-colors">
                {{ cat }}
              </li>
            </ul>
          </div>

          <!-- Recent Posts -->
          <div class="bg-white rounded-[24px] p-6 shadow-[0_2px_12px_rgba(0,0,0,0.02)] border border-gray-50">
            <h4 class="font-bold text-gray-900 mb-5 text-[15px]">Recent Posts</h4>
            <div class="flex flex-col gap-5">
              <div v-for="post in recentPosts" :key="post.id" class="flex items-start gap-3 cursor-pointer group">
                <img :src="post.image" class="w-20 h-[56px] object-cover rounded-md" />
                <div class="flex flex-col gap-1">
                  <h5 class="text-[12px] font-bold text-gray-900 leading-snug group-hover:text-[#2FA4D9] transition-colors line-clamp-2">
                    {{ post.title }}
                  </h5>
                  <span class="text-[10px] text-gray-400 font-semibold tracking-wider uppercase">{{ post.date }}</span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import blog1 from "~/assets/img/blogs/blog1.png";
import ContactForm from "../contact/contactForm.vue";

const categories = [
  "Helping poor",
  "Water Problem",
  "Helping poor",
  "Charity",
  "Medical campaign",
  "Free food"
];

const recentPosts = [
  { id: 1, image: blog1, title: "Bringing Pure Water to Arid Regions", date: "OCT 12, 2026" },
  { id: 2, image: blog1, title: "Bringing Pure Water to Arid Regions", date: "OCT 12, 2026" },
  { id: 3, image: blog1, title: "Bringing Pure Water to Arid Regions", date: "OCT 12, 2026" },
  { id: 4, image: blog1, title: "Bringing Pure Water to Arid Regions", date: "OCT 12, 2026" },
];

const formFields = [
  { name: 'fullName',  label: 'Full Name',     type: 'text',     placeholder: 'eg. John Doe' },
  { name: 'email',     label: 'Email Address', type: 'email',    placeholder: 'eg. someone@email.com' },
  { name: 'phone',     label: 'Phone Number',  type: 'tel',      placeholder: '98XXXXXXXX' },
  { name: 'message',   label: 'Message',       type: 'textarea', placeholder: 'Tell us about your inquiry', rows: 4 },
]
</script>
