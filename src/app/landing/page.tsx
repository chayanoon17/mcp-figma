'use client';

import { useState } from 'react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white font-poppins overflow-x-hidden">
      <HeroSection />
      <CoursesSection />
      <BenefitsSection />
      <InstructorSection />
      <TestimonialsSection />
      <GetStartedSection />
      <Footer />
    </div>
  );
}

// ==================== HERO SECTION ====================
function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#6F3DFF] via-[#8B5CF6] to-white" />
      
      {/* Decorative Circle */}
      <div className="absolute left-[-100px] top-[400px] w-[200px] h-[200px] rounded-full border-[9px] border-white/50" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Navigation */}
        <nav className="flex items-center justify-between py-8">
          <span className="text-white text-2xl font-semibold font-cabin">Your Logo</span>
          <div className="flex items-center gap-10">
            <a href="#" className="text-white font-semibold text-lg hover:opacity-80 transition">Home</a>
            <a href="#" className="text-white font-semibold text-lg hover:opacity-80 transition">About us</a>
            <a href="#" className="text-white font-semibold text-lg hover:opacity-80 transition">Service</a>
            <a href="#" className="text-white font-semibold text-lg hover:opacity-80 transition">Courses</a>
          </div>
          <button className="bg-[#0B036B] text-white px-6 py-2 rounded-lg font-semibold text-sm hover:bg-[#1a1082] transition">
            Contract
          </button>
        </nav>

        {/* Hero Content */}
        <div className="grid grid-cols-2 gap-12 mt-16 items-center">
          {/* Left - Image */}
          <div className="relative">
            {/* Main Circle with Image */}
            <div className="relative w-[500px] h-[500px]">
              <div className="absolute inset-0 rounded-full bg-gray-300 overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-purple-200 to-purple-400 flex items-end justify-center">
                  <div className="w-[80%] h-[90%] bg-gradient-to-t from-purple-600/30 to-transparent rounded-t-full" />
                </div>
              </div>
              {/* Decorative ring */}
              <div className="absolute -bottom-10 left-0 w-[420px] h-[310px] border-[8px] border-white/70 rounded-full" 
                   style={{ borderRadius: '50%', transform: 'rotateX(60deg)' }} />
              
              {/* Floating Icons */}
              <div className="absolute top-8 right-20 w-[45px] h-[45px] bg-[#FF8345] rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-white text-xl">📊</span>
              </div>
              <div className="absolute bottom-32 right-0 w-[45px] h-[45px] bg-[#48B774] rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-white text-xl">✓</span>
              </div>
              <div className="absolute bottom-20 left-0 w-[55px] h-[55px] bg-[#48B774] rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-white text-xl">💼</span>
              </div>
            </div>
          </div>

          {/* Right - Text */}
          <div>
            <h1 className="text-white text-6xl font-bold font-cabin leading-tight">
              A revolutionary<br />way to educate.
            </h1>
            <p className="text-white/90 text-lg mt-6 font-cabin leading-relaxed">
              "Online education is electronically supported learning that<br />
              relies on the Internet for teacher/student interaction and<br />
              the distribution of class materials."
            </p>
            <button className="mt-8 bg-gradient-to-b from-[#A181FF] to-[#875DFF]/0 text-white px-10 py-4 rounded-xl font-semibold text-xl font-cabin hover:opacity-90 transition border border-white/30">
              Get Started
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="flex justify-center gap-8 mt-16 pb-20">
          <StatCard icon="⏱️" number="60,0000+" label="Hours Content" />
          <StatCard icon="👥" number="10,0000+" label="Student" />
          <StatCard icon="🌍" number="112+" label="Country" />
        </div>
      </div>
    </section>
  );
}

function StatCard({ icon, number, label }: { icon: string; number: string; label: string }) {
  return (
    <div className="bg-white rounded-lg p-6 w-[148px] shadow-lg border-l-4 border-gradient-to-b from-[#7748FF] to-transparent"
         style={{ boxShadow: '3px 7px 15px rgba(0, 0, 0, 0.25)', borderImage: 'linear-gradient(to bottom, #7748FF, transparent) 1' }}>
      <div className="text-4xl mb-2">{icon}</div>
      <p className="text-[#7041F5] text-2xl font-bold font-cabin">{number}</p>
      <p className="text-[#7041F5] text-sm font-bold">{label}</p>
    </div>
  );
}

// ==================== COURSES SECTION ====================
function CoursesSection() {
  const courses = [
    { title: 'Web development', image: '💻', color: '#6NM3BC' },
    { title: 'Creative Writing', image: '✍️', color: '#U3MX1R' },
    { title: 'Graphic Design', image: '🎨', color: '#K572ZN' },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-[#0B036B] text-5xl font-bold text-center">
          Our Popular courses
        </h2>
        <p className="text-black/70 text-2xl text-center mt-4 font-medium">
          Now, it's time to come up with a great slogan to tie all the pieces together.
        </p>

        <div className="grid grid-cols-3 gap-8 mt-16">
          {courses.map((course, index) => (
            <CourseCard key={index} {...course} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CourseCard({ title, image }: { title: string; image: string; color: string }) {
  return (
    <div className="rounded-2xl overflow-hidden bg-gray-100 group hover:shadow-xl transition-shadow">
      {/* Image */}
      <div className="h-[280px] bg-gradient-to-br from-purple-100 to-purple-200 flex items-center justify-center relative">
        <span className="text-8xl">{image}</span>
        <div className="absolute top-2 left-4">
          <span className="bg-[#784BFE] text-white text-xs px-3 py-1 rounded">Creative</span>
        </div>
      </div>
      
      {/* Content */}
      <div className="p-6 bg-white">
        <h3 className="text-[#0B036B] text-2xl font-bold font-lato">{title}</h3>
        <p className="text-black/70 text-sm mt-3 leading-relaxed">
          Now, it's time to come up with a great slogan to tie all the pieces together.
        </p>
        
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-2">
            <span className="text-[#794BFF]">▶</span>
            <span className="text-[#0B036B] font-bold text-sm">12x Lessons</span>
          </div>
          <div className="flex items-center gap-1 bg-[#794BFF] px-3 py-1 rounded-lg">
            <span className="text-yellow-400">⭐</span>
            <span className="text-white text-sm">4.9</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==================== BENEFITS SECTION ====================
function BenefitsSection() {
  return (
    <section className="py-20 bg-[#784BFE] relative overflow-hidden">
      {/* Floating profile images */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-40 w-20 h-20 rounded-full bg-gray-300 border-4 border-white" />
        <div className="absolute top-40 left-10 w-32 h-32 rounded-full bg-gray-400 border-4 border-white" />
        <div className="absolute bottom-20 left-20 w-28 h-28 rounded-full bg-gray-300 border-4 border-white" />
        <div className="absolute top-10 right-20 w-24 h-24 rounded-full bg-gray-400 border-4 border-white" />
        <div className="absolute bottom-40 right-10 w-20 h-20 rounded-full bg-gray-300 border-4 border-white" />
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-right">
          <h2 className="text-white text-5xl font-black font-lato leading-tight">
            Benifits from our online<br />learning
          </h2>

          <div className="mt-12 space-y-8">
            <BenefitItem 
              icon="🎓" 
              title="Online Degrees" 
              description="Lorem ipsum dolor sit amet, consectetur adipiscing elit ut aliquam, purus sit amet luctus venenatis, lectus magna fringilla urna, porttitor rhoncus dolor purus non enim"
            />
            <BenefitItem 
              icon="📚" 
              title="Short courses" 
              description="Lorem ipsum dolor sit amet, consectetur adipiscing elit ut aliquam, purus sit amet luctus venenatis"
            />
            <BenefitItem 
              icon="👨‍🏫" 
              title="Expert Traning" 
              description="Lorem ipsum dolor sit amet, consectetur adipiscing elit ut aliquam, purus sit amet luctus venenatis, lectus magna fringilla urna, porttitor"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function BenefitItem({ icon, title, description }: { icon: string; title: string; description: string }) {
  return (
    <div className="flex items-start gap-4 justify-end">
      <div className="text-right max-w-md">
        <h3 className="text-white text-2xl font-bold font-lato">{title}</h3>
        <p className="text-white/80 text-sm mt-2 leading-relaxed">{description}</p>
      </div>
      <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-3xl flex-shrink-0">
        {icon}
      </div>
    </div>
  );
}

// ==================== INSTRUCTOR SECTION ====================
function InstructorSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-[#0B036B] text-5xl font-black font-lato leading-tight">
              Become an Instructor
            </h2>
            <p className="text-black/80 text-lg mt-6 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit ut aliquam, purus sit amet luctus venenatis, lectus magna fringilla urna, porttitor rhoncus dolor purus non enim praesent elementum facilisis leo,
            </p>
            <p className="text-black/80 text-lg mt-4 leading-relaxed">
              vel fringilla est ullamcorper eget nulla facilisi etiam dignissim diam quis enim lobortis scelerisque fermentum dui faucibus in ornare quam viverra orci
            </p>
            <button className="mt-8 border-2 border-[#794BFF] text-[#0B036B] px-8 py-4 rounded-xl font-semibold text-xl hover:bg-[#794BFF] hover:text-white transition">
              Click Here to Apply
            </button>
          </div>
          
          <div className="relative">
            <div className="absolute -right-20 top-1/2 -translate-y-1/2 w-[280px] h-[280px] rounded-full bg-[#AD8FFF]" />
            <div className="relative z-10 w-[300px] h-[430px] bg-gradient-to-b from-gray-200 to-gray-300 rounded-2xl mx-auto" />
          </div>
        </div>
      </div>
    </section>
  );
}

// ==================== TESTIMONIALS SECTION ====================
function TestimonialsSection() {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Floating avatars */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-24 left-28 w-28 h-28 rounded-full bg-gray-300 border-4 border-yellow-300" />
        <div className="absolute bottom-20 left-0 w-36 h-36 rounded-full bg-gray-400 border-4 border-pink-300" />
        <div className="absolute top-32 right-20 w-24 h-24 rounded-full bg-gray-300 border-4 border-red-300" />
        <div className="absolute bottom-40 right-0 w-28 h-28 rounded-full bg-gray-400 border-4 border-blue-300" />
        <div className="absolute top-60 right-40 w-16 h-16 rounded-full bg-gray-300 border-4 border-purple-300" />
        <div className="absolute bottom-60 left-1/3 w-16 h-16 rounded-full bg-gray-300 border-4 border-red-200" />
      </div>

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <h2 className="text-[#0B036B] text-5xl font-black font-lato">
          Student Testimonial
        </h2>
        <p className="text-black/80 text-lg mt-4 max-w-2xl mx-auto">
          vel fringilla est ullamcorper eget nulla facilisi etiam dignissim diam quis enim lobortis scelerisque fermentum dui faucibus in ornare quam viverra orci
        </p>

        {/* Testimonial Card */}
        <div className="mt-16 bg-white rounded-2xl p-10 shadow-lg border-4 border-[#AD90FF] max-w-2xl mx-auto relative">
          {/* Avatar */}
          <div className="absolute -left-20 top-1/2 -translate-y-1/2 w-36 h-36 rounded-full bg-gray-300 border-4 border-[#AD90FF]" />
          
          <p className="text-black/80 text-xl leading-relaxed pl-16">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit ut aliquam, purus sit amet luctus venenatis, lectus magna fringilla urna, porttitor
          </p>
          <p className="text-black font-semibold text-xl mt-6 pl-16">
            -Jeo Stanlee
          </p>
        </div>
      </div>
    </section>
  );
}

// ==================== GET STARTED SECTION ====================
function GetStartedSection() {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');

  return (
    <section className="py-20 bg-white relative">
      {/* Background decoration */}
      <div className="absolute bottom-0 left-0 right-0 h-[600px] bg-gradient-to-t from-[#6F3DFF]/20 to-transparent" />

      <div className="max-w-3xl mx-auto px-6 relative z-10">
        <div className="bg-gray-200 rounded-xl p-12 border-4 border-[#7242FF]">
          <h2 className="text-[#0B036B] text-5xl font-black font-lato text-center">
            Get Started Now!
          </h2>
          <p className="text-black/80 text-lg text-center mt-4">
            vel fringilla est ullamcorper eget nulla facilisi etiam dignissim diam quis enim lobortis scelerisque fermentum dui faucibus in ornare quam viverra orci
          </p>

          <div className="mt-10 space-y-6">
            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-6 py-5 rounded-2xl border border-[#794AFF] bg-white text-lg outline-none focus:ring-2 focus:ring-[#794AFF]"
            />
            <input
              type="email"
              placeholder="Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-6 py-5 rounded-2xl border border-[#794AFF] bg-white text-lg outline-none focus:ring-2 focus:ring-[#794AFF]"
            />
            <button className="w-1/2 mx-auto block bg-[#794BFF] text-white py-4 rounded-xl font-semibold text-xl hover:bg-[#6a3de6] transition">
              Submit
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

// ==================== FOOTER ====================
function Footer() {
  return (
    <footer className="bg-gradient-to-t from-[#6F3DFF] to-[#8B5CF6] py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-5 gap-8">
          {/* Logo & Description */}
          <div className="col-span-1">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-white rounded-full" />
              <span className="text-white font-bold">Logo</span>
            </div>
            <p className="text-white/80 text-sm mt-4 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit ut aliquam, purus sit amet luctus venenatis, lectus magna fringilla urna, porttitor
            </p>
            <div className="flex gap-3 mt-6">
              <div className="w-7 h-7 bg-white/20 rounded-full flex items-center justify-center text-white text-sm">Be</div>
              <div className="w-7 h-7 bg-white/20 rounded-full flex items-center justify-center text-white text-sm">Li</div>
              <div className="w-7 h-7 bg-white/20 rounded-full flex items-center justify-center text-white text-sm">Fb</div>
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-extrabold text-lg">Company</h4>
            <ul className="mt-4 space-y-3">
              <li><a href="#" className="text-white/80 hover:text-white transition">About Us</a></li>
              <li><a href="#" className="text-white/80 hover:text-white transition">Services</a></li>
              <li><a href="#" className="text-white/80 hover:text-white transition">Community</a></li>
              <li><a href="#" className="text-white/80 hover:text-white transition">Testimonial</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-extrabold text-lg">Support</h4>
            <ul className="mt-4 space-y-3">
              <li><a href="#" className="text-white/80 hover:text-white transition">Help Center</a></li>
              <li><a href="#" className="text-white/80 hover:text-white transition">Tweet @ Us</a></li>
              <li><a href="#" className="text-white/80 hover:text-white transition">Webians</a></li>
              <li><a href="#" className="text-white/80 hover:text-white transition">Feedback</a></li>
            </ul>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-extrabold text-lg">Links</h4>
            <ul className="mt-4 space-y-3">
              <li><a href="#" className="text-white/80 hover:text-white transition">Courses</a></li>
              <li><a href="#" className="text-white/80 hover:text-white transition">Become Teacher</a></li>
              <li><a href="#" className="text-white/80 hover:text-white transition">Service</a></li>
              <li><a href="#" className="text-white/80 hover:text-white transition">All in One</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-extrabold text-lg">Contact Us</h4>
            <ul className="mt-4 space-y-3">
              <li><span className="text-white/80">(91) 98765 4321 54</span></li>
              <li><span className="text-white/80">support@mail.com</span></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

