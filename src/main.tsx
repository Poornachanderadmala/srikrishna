import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

type Activity = { icon: string; title: string; description: string }

const activities: Activity[] = [
  { icon: '✦', title: 'Daily Darshan & Aarti', description: 'Begin or end the day in prayer and sacred offering.' },
  { icon: '♫', title: 'Bhajans & Kirtan', description: 'Come together in joyful devotional chanting.' },
  { icon: '✽', title: 'Festivals', description: 'Celebrate holy days and special occasions together.' },
]

function App() {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const message = document.querySelector<HTMLParagraphElement>('#form-message')
    if (message) message.textContent = 'Thank you. This demo form is ready to connect to the temple email service.'
  }

  return <>
    <div className="topline">Hare Krishna · A place for devotion, wisdom, community & service</div>
    <header className="nav">
      <a className="brand" href="#home"><span className="mark">ॐ</span><span>Sri Krishna Mandir<br />Mandagada</span></a>
      <nav className="links" aria-label="Main navigation">
        <a href="#home">Home</a><a href="#about">About</a><a href="#activities">Activities</a><a href="#contact">Contact</a><a className="donate" href="#contact">Support the Temple</a>
      </nav>
    </header>
    <div className="ribbon" aria-label="Devotional message"><div className="ribbon-track">{Array.from({ length: 4 }, (_, i) => <span key={i}>హరే కృష్ణ హరే కృష్ణ కృష్ణ కృష్ణ హరే హరే ✦</span>)}</div></div>
    <main>
      <section id="home" className="hero"><div className="hero-content"><p className="eyebrow">Welcome to our spiritual home</p><h1>Welcome to Sri Krishna Mandir Mandagada</h1><p className="lead">A place for devotion, wisdom, community, and service.</p><div className="actions"><a className="button primary" href="#contact">Visit the Temple</a><a className="button" href="#activities">Upcoming Activities</a></div></div></section>
      <section className="darshan"><div><p className="eyebrow">Daily at the mandir</p><h2>Join us in devotion.</h2><p>All are warmly welcome for darshan, prayer and community fellowship. Please confirm the schedule before planning your visit.</p></div><div className="schedule"><div><strong>Morning</strong>Darshan & Aarti<br /><em>[Time to be confirmed]</em></div><div><strong>Evening</strong>Sandhya Aarti<br /><em>[Time to be confirmed]</em></div></div></section>
      <section id="about" className="about"><img src="https://images.unsplash.com/photo-1604608670093-642bd96be4ec?auto=format&fit=crop&w=1000&q=85" alt="Temple bells and flower garlands" /><div><p className="eyebrow">About the mandir</p><h2>A welcoming space for every seeker.</h2><p>Sri Krishna Mandir Mandagada is envisioned as a peaceful place to worship, learn, serve and celebrate together. Our temple details and history will be lovingly added by the temple administration.</p><div className="mini-grid"><div><h3>Our Temple</h3><p>[Temple history and founding details]</p></div><div><h3>Our Values</h3><p>Devotion, compassion, service and community.</p></div><div><h3>Our Vision</h3><p>To share spiritual wisdom in everyday life.</p></div></div><blockquote>“Whenever there is a decline in righteousness … I manifest Myself.”<small>Bhagavad Gita — [Verse reference to be confirmed]</small></blockquote></div></section>
      <section id="activities"><div className="heading"><p className="eyebrow">Ways to participate</p><h2>Devotion in community.</h2><p>Discover worship and celebration opportunities for all visitors.</p></div><div className="cards">{activities.map(activity => <article className="card" key={activity.title}><span className="icon">{activity.icon}</span><h3>{activity.title}</h3><p>{activity.description}</p></article>)}</div></section>
      <section className="events"><div className="heading"><p className="eyebrow">Temple calendar</p><h2>Upcoming activities.</h2><p>These are editable placeholders. Please contact the temple to confirm attendance and timings.</p></div><article className="event"><span className="date">[Date to be confirmed]</span><h3>Community Kirtan</h3><p>Join an evening of devotional music, reflection and fellowship.</p><a href="#contact">Register / enquire →</a></article></section>
      <section className="gallery-section"><div className="heading"><p className="eyebrow">Temple moments</p><h2>Come, see and celebrate.</h2></div><div className="gallery"><img src="https://images.unsplash.com/photo-1608031772681-7559fba1e7b0?auto=format&fit=crop&w=1100&q=85" alt="Decorative temple interior" /><img src="https://images.unsplash.com/photo-1588598198321-9735fd52455b?auto=format&fit=crop&w=800&q=85" alt="Flower offerings" /><img src="https://images.unsplash.com/photo-1600508774634-4e11d34730e2?auto=format&fit=crop&w=800&q=85" alt="Traditional lamp" /><img src="https://images.unsplash.com/photo-1590487988256-9ed24133863e?auto=format&fit=crop&w=800&q=85" alt="Temple courtyard" /><img src="https://images.unsplash.com/photo-1598514982901-ae6279f1a520?auto=format&fit=crop&w=800&q=85" alt="Indian festival decoration" /></div></section>
      <section id="contact" className="contact"><div><p className="eyebrow">Plan your visit</p><h2>We would love to welcome you.</h2><p className="contact-copy">For temple visits, activities or general enquiries, please use the details below. All contact information is ready for the administration to update.</p><dl><div><dt>Temple Address</dt><dd>[Full Mandagada address to be confirmed]</dd></div><div><dt>Phone / WhatsApp</dt><dd>[Phone number to be confirmed]</dd></div><div><dt>Email</dt><dd>[Email address to be confirmed]</dd></div><div><dt>Visiting Hours</dt><dd>[Opening hours to be confirmed]</dd></div></dl></div><form onSubmit={handleSubmit}><input name="name" aria-label="Name" placeholder="Your name" required /><input name="phone" type="tel" aria-label="Phone" placeholder="Phone number" /><input name="email" type="email" aria-label="Email" placeholder="Email address" required /><input name="subject" aria-label="Subject" placeholder="Subject" /><textarea name="message" aria-label="Message" placeholder="Your message" required /><button className="button primary" type="submit">Send Message</button><p id="form-message">This form is a visual demo. Connect it to your preferred email or form service before publishing.</p></form></section>
    </main>
    <footer><div><strong>Sri Krishna Mandir Mandagada</strong><br />May every visitor find peace, purpose and devotion.</div><div className="social"><a href="#contact">Facebook</a><a href="#contact">Instagram</a><a href="#contact">YouTube</a><a href="#contact">WhatsApp</a></div><div>© {new Date().getFullYear()} · Details to be confirmed</div></footer>
  </>
}

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
