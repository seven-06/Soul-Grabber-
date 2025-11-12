import React, { useState, useEffect } from 'react'
import RecommendationForm from './components/RecommendationForm'
import RecommendationResult from './components/RecommendationResult'

// Real device database from CSV
const phones = [
  { name: 'Samsung Galaxy S24 Ultra', camera: 10, ip_rating: 8, battery: 5, performance: 10, price: 150000 },
  { name: 'Samsung M34', camera: 6, ip_rating: 1, battery: 7, performance: 5, price: 30000 },
  { name: 'Google Pixel 7a', camera: 9, ip_rating: 7, battery: 5, performance: 7, price: 49000 },
  { name: 'Vivo X200 Pro', camera: 10, ip_rating: 8, battery: 7, performance: 10, price: 80000 },
  { name: 'OnePlus Nord CE 3', camera: 6, ip_rating: 1, battery: 5, performance: 8, price: 19900 },
  { name: 'POCO X5 Pro', camera: 6, ip_rating: 1, battery: 5, performance: 7, price: 34000 },
  { name: 'Infinix Note 30 Pro', camera: 6, ip_rating: 1, battery: 7, performance: 6, price: 49900 },
  { name: 'Nokia X30', camera: 7, ip_rating: 8, battery: 6, performance: 6, price: 15900 },
  { name: 'CAT S62 Pro', camera: 5, ip_rating: 8, battery: 6, performance: 5, price: 68000 },
];

const laptops = [
  { name: "MacBook Pro 15", screen: "IPS Retina 2880x1800", cpu: "Intel Core i7 2.7GHz", ram: "16GB", storage: "512GB SSD", price: 299900 },
  { name: "Acer Swift 3", screen: "IPS Full HD 1920x1080", cpu: "Intel Core i7 8550U", ram: "8GB", storage: "256GB SSD", price: 89900 },
  { name: "ASUS ROG Strix", screen: "Full HD 1920x1080", cpu: "AMD Ryzen 1700", ram: "16GB", storage: "256GB SSD + 1TB HDD", price: 159900 },
  { name: "Acer Aspire 3", screen: "1366x768", cpu: "Intel Core i3 7130U", ram: "4GB", storage: "1TB HDD", price: 44900 },
  { name: "ASUS ZenBook Pro", screen: "4K Ultra HD 3840x2160", cpu: "Intel Core i7 6700HQ", ram: "12GB", storage: "128GB SSD + 1TB HDD", price: 189900 }
];

export default function App() {
  const [result, setResult] = useState(null)

  // Theme: 'light' | 'dark' persisted to localStorage
  const [theme, setTheme] = useState(() => {
    try {
      const stored = localStorage.getItem('theme')
      if (stored) return stored
    } catch (e) {}
    if (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark'
    }
    return 'light'
  })

  useEffect(() => {
    // quick runtime check for blank-screen debugging
    console.log('App mounted — if you see this in the browser console, React mounted successfully')
    // apply theme to document element for CSS selectors
    try {
      document.documentElement.setAttribute('data-theme', theme)
      localStorage.setItem('theme', theme)
    } catch (e) {
      // ignore
    }
  }, [theme])

  const toggleTheme = () => setTheme(t => (t === 'dark' ? 'light' : 'dark'))

  const handleRecommend = (input) => {
    const { budget, useCase, deviceType } = input
    const recs = recommendDevices(budget, useCase, deviceType)
    setResult(recs)
  }

  return (
    <div className="app">
      <header className="header">
        <a href="/" className="logo">
          {/* place your logo image at `public/logo.png` (served at /logo.png) */}
          <img src="/logo.png" alt="Soul Grabber" />
          <span>Soul Grabber</span>
        </a>
        <div style={{display: 'flex', gap: 12, alignItems: 'center'}}>
          <a href="/" className="nav-button">Home</a>
          <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </div>
      </header>

      <section className="hero">
        <h1>Find Your Perfect <span>Tech Companion</span></h1>
        <p>Soul Grabber helps you discover the ideal device that matches your needs, budget, and lifestyle with intelligent recommendations.</p>
      </section>

      <main>
        <RecommendationForm onRecommend={handleRecommend} />
        <RecommendationResult result={result} />

        <section className="categories">
          <h2>Browse by Category</h2>
          <div className="category-grid">
            <div className="category-card phones">
              <div className="category-icon">📱</div>
              <h3>Smartphones</h3>
              <p>Explore smartphones from top brands</p>
            </div>
            <div className="category-card laptops">
              <div className="category-icon">💻</div>
              <h3>Laptops</h3>
              <p>Explore laptops from top brands</p>
            </div>
            <div className="category-card gaming">
              <div className="category-icon">🎮</div>
              <h3>Gaming</h3>
              <p>Explore gaming from top brands</p>
            </div>
          </div>
        </section>

        <section className="features">
          <h2>Why Choose Soul Grabber?</h2>
          <div className="features-grid">
            <div className="feature">
              <div className="feature-icon">🔍</div>
              <h3>Smart Search</h3>
              <p>AI-powered recommendations based on your needs</p>
            </div>
            <div className="feature">
              <div className="feature-icon">⚡</div>
              <h3>Instant Results</h3>
              <p>Get personalized suggestions in seconds</p>
            </div>
            <div className="feature">
              <div className="feature-icon">✓</div>
              <h3>Verified Data</h3>
              <p>Real specs from trusted sources</p>
            </div>
            <div className="feature">
              <div className="feature-icon">💰</div>
              <h3>Best Value</h3>
              <p>Find the perfect device within your budget</p>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <small>Powered by Smart Algorithm</small>
      </footer>
    </div>
  )
}

// Recommendation engine (data-driven)
function recommendDevices(budgetRaw, useCase, deviceType) {
  const budget = Number(budgetRaw) || 0
  if (budget <= 0) return { message: 'Please enter a valid positive budget.' }

  // Convert budget to INR (assumed input is USD)
  const budgetINR = budget * 83; // Approximate USD to INR conversion

  // Helper to score devices based on use case
  const scoreDevice = (device, type) => {
    if (type === 'mobile') {
      let score = 0;
      switch(useCase) {
        case 'photo':
          score = device.camera * 2 + device.performance;
          break;
        case 'gaming':
          score = device.performance * 2 + device.battery;
          break;
        case 'productivity':
          score = device.performance + device.battery + device.ip_rating;
          break;
        default:
          score = (device.camera + device.performance + device.battery + device.ip_rating) / 4;
      }
      return score;
    } else {
      let score = 0;
      const hasHighRes = device.screen.includes('2880x1800') || device.screen.includes('3840x2160');
      const hasSSD = device.storage.includes('SSD');
      const ramGB = parseInt(device.ram);
      
      switch(useCase) {
        case 'gaming':
          score = (device.cpu.includes('Ryzen') || device.cpu.includes('i7')) ? 10 : 5;
          score += ramGB >= 16 ? 10 : ramGB >= 8 ? 5 : 0;
          break;
        case 'photo':
          score = hasHighRes ? 10 : 5;
          score += hasSSD ? 5 : 0;
          break;
        case 'productivity':
          score = hasSSD ? 8 : 4;
          score += ramGB >= 8 ? 7 : 3;
          break;
        default:
          score = (hasHighRes ? 5 : 3) + (hasSSD ? 5 : 3) + (ramGB >= 8 ? 5 : 3);
      }
      return score;
    }
  };

  // Get available devices within budget
  const getRecommendations = (type) => {
    const devices = type === 'mobile' ? phones : laptops;
    const withinBudget = devices.filter(d => d.price <= budgetINR);
    
    if (withinBudget.length === 0) {
      return null;
    }

    // Score and sort devices
    const scored = withinBudget
      .map(d => ({ ...d, score: scoreDevice(d, type) }))
      .sort((a, b) => b.score - a.score);

    return scored[0];
  };

  // Handle component recommendations separately
  if (deviceType === 'components') {
    return {
      message: 'PC component recommendations are not available in the current dataset. Please choose mobile, laptop, or any.',
    };
  }

  // For 'any' type, check both mobile and laptop recommendations
  if (deviceType === 'any') {
    const mobileRec = getRecommendations('mobile');
    const laptopRec = getRecommendations('laptop');
    
    // Compare scores and return the better option
    if (!mobileRec && !laptopRec) {
      return { message: 'No devices found within your budget. Consider increasing your budget.' };
    }
    
    if (!mobileRec) return formatRecommendation(laptopRec, 'laptop');
    if (!laptopRec) return formatRecommendation(mobileRec, 'mobile');
    
    return mobileRec.score > laptopRec.score 
      ? formatRecommendation(mobileRec, 'mobile')
      : formatRecommendation(laptopRec, 'laptop');
  }

  // For specific device types
  const recommendation = getRecommendations(deviceType);
  if (!recommendation) {
    return { 
      message: `No ${deviceType} found within your budget of $${budget} (₹${budgetINR}). Consider increasing your budget.`
    };
  }

  return formatRecommendation(recommendation, deviceType);
}

// Helper to format the recommendation response
function formatRecommendation(device, type) {
  if (type === 'mobile') {
    return {
      name: device.name,
      specs: {
        'Camera Rating': `${device.camera}/10`,
        'Water/Dust Protection': `IP${device.ip_rating * 6 + 2}`,
        'Battery Life': `${device.battery}/10`,
        'Performance': `${device.performance}/10`
      },
      price: {
        inr: device.price,
        usd: Math.round(device.price / 83)
      },
      tips: [
        device.camera >= 8 ? 'Great for photography!' : '',
        device.performance >= 8 ? 'Excellent gaming performance' : '',
        device.ip_rating >= 7 ? 'Water and dust resistant' : '',
        device.battery >= 7 ? 'Long battery life' : ''
      ].filter(Boolean)
    };
  } else {
    return {
      name: device.name,
      specs: {
        'Display': device.screen,
        'Processor': device.cpu,
        'Memory': device.ram,
        'Storage': device.storage
      },
      price: {
        inr: device.price,
        usd: Math.round(device.price / 83)
      },
      tips: [
        device.storage.includes('SSD') ? 'Fast SSD storage included' : '',
        device.screen.includes('2880x1800') || device.screen.includes('3840x2160') ? 'High-resolution display' : '',
        parseInt(device.ram) >= 16 ? 'Great for multitasking' : '',
        device.cpu.includes('i7') || device.cpu.includes('Ryzen 7') ? 'High-performance processor' : ''
      ].filter(Boolean)
    };
  }
}