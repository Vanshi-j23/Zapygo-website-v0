import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  message: string;
  agreed: boolean;
}

interface FormErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  message?: string;
  agreed?: string;
}

export default function ContactUs() {
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    message: '',
    agreed: false,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const validate = (data: FormData): FormErrors => {
    const newErrors: FormErrors = {};
    if (!data.firstName.trim()) newErrors.firstName = 'This field is required';
    if (!data.lastName.trim()) newErrors.lastName = 'This field is required';
    if (!data.email.trim()) {
      newErrors.email = 'This field is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!data.phone.trim()) {
      newErrors.phone = 'This field is required';
    } else if (!/^\+?[\d\s\-]{8,}$/.test(data.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    if (!data.message.trim()) newErrors.message = 'This field is required';
    if (!data.agreed) newErrors.agreed = 'You must agree to the Privacy Policy';
    return newErrors;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const updated = { ...formData, [name]: value };
    setFormData(updated);
    if (touched[name]) {
      const newErrors = validate(updated);
      setErrors(prev => ({ ...prev, [name]: newErrors[name as keyof FormErrors] }));
    }
  };

  const handleBlur = (name: string) => {
    setTouched(prev => ({ ...prev, [name]: true }));
    const newErrors = validate(formData);
    setErrors(prev => ({ ...prev, [name]: newErrors[name as keyof FormErrors] }));
  };

  const handleSubmit = () => {
  
    const allTouched = { firstName: true, lastName: true, email: true, phone: true, message: true, agreed: true };
    setTouched(allTouched);
    const newErrors = validate(formData);
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const inputStyle = (field: string): React.CSSProperties => ({
    width: '100%',
    marginTop: '8px',
    padding: '14px 16px',
    borderRadius: '12px',
    border: `2px solid ${errors[field as keyof FormErrors] ? '#df1f26' : '#ffdede'}`,
    backgroundColor: errors[field as keyof FormErrors] ? '#fff0f0' : '#fff5f5',
    fontSize: '16px',
    fontFamily: 'Roboto, sans-serif',
    outline: 'none',
    boxSizing: 'border-box',
    transition: 'border 0.2s',
  });

  const labelStyle: React.CSSProperties = {
    fontSize: '14px',
    fontWeight: 600,
    color: '#333',
    fontFamily: 'Roboto, sans-serif',
  };

  const errorStyle: React.CSSProperties = {
    color: '#df1f26',
    fontSize: '12px',
    marginTop: '4px',
    fontFamily: 'Roboto, sans-serif',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
  };

  return (
   <div style={{ 
  width: '1440px', 
  backgroundColor: 'white', 
  minHeight: '100vh', 
  position: 'relative',
  display: 'flex',
  flexDirection: 'column'
}}>
      <Navbar variant="dark" />

      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        style={{ textAlign: 'center', paddingTop: '10px', paddingBottom: '60px' }}
      >
        <span style={{ position: 'relative', display: 'inline-block' }}>
          <motion.span
            style={{
              position: 'absolute',
              bottom: '8px',
              left: 0,
              height: '40px',
              backgroundColor: '#df1f26',
              zIndex: 0,
              borderRadius: '2px',
            }}
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ duration: 0.8, delay: 0.3 }}
          />
          <h1 style={{
            position: 'relative',
            zIndex: 1,
            fontSize: '64px',
            fontFamily: 'Space Grotesk, sans-serif',
            fontWeight: 700,
            color: 'black',
            margin: 0,
          }}>
            Contact Us
          </h1>
        </span>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          style={{ fontSize: '20px', color: '#555', marginTop: '20px', fontFamily: 'Roboto, sans-serif' }}
        >
          Get in touch with our team for any inquiries about our services,<br />
          partnership opportunities, or support.
        </motion.p>
      </motion.div>

      {/* Main Content */}
      <div style={{ display: 'flex', gap: '40px', padding: '0 100px', alignItems: 'flex-start' }}>

        {/* Form Card */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          style={{
            flex: 2,
            backgroundColor: 'white',
            borderRadius: '24px',
            padding: '50px',
            border: '2px solid #df1f26',
            boxShadow: '0px 8px 30px rgba(223, 31, 38, 0.1)',
          }}
        >
          {submitted ? (
  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    style={{ textAlign: 'center', padding: '60px 0' }}
  >
    {/* Red circle with white tick + splash dots */}
    <div style={{ position: 'relative', display: 'inline-block', marginBottom: '28px' }}>
      
      {/* Splash dots */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
        <motion.div
          key={angle}
          initial={{ opacity: 1, x: 0, y: 0, scale: 1 }}
          animate={{
            opacity: 0,
            x: Math.cos((angle * Math.PI) / 180) * 60,
            y: Math.sin((angle * Math.PI) / 180) * 60,
            scale: 0,
          }}
          transition={{ duration: 0.7, delay: 0.2 + i * 0.04, ease: 'easeOut' }}
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: i % 2 === 0 ? '10px' : '7px',
            height: i % 2 === 0 ? '10px' : '7px',
            borderRadius: '50%',
            backgroundColor: '#df1f26',
            transform: 'translate(-50%, -50%)',
            pointerEvents: 'none',
          }}
        />
      ))}

      {/* Red circle */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 18, delay: 0.1 }}
        style={{
          width: '90px',
          height: '90px',
          borderRadius: '50%',
          backgroundColor: '#df1f26',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {/* White tick SVG */}
        <motion.svg
          width="44"
          height="44"
          viewBox="0 0 44 44"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.35 }}
        >
          <motion.path
            d="M10 22L18 31L34 13"
            stroke="white"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.5, delay: 0.35, ease: 'easeOut' }}
          />
        </motion.svg>
      </motion.div>
    </div>

    <h2 style={{ fontSize: '36px', color: '#df1f26', fontFamily: 'Space Grotesk, sans-serif' }}>
      Message Sent!
    </h2>
    <p style={{ fontSize: '18px', color: '#555', fontFamily: 'Roboto, sans-serif' }}>
      We'll get back to you within 24 hours.
    </p>
    <button
      onClick={() => {
        setSubmitted(false);
        setFormData({ firstName: '', lastName: '', email: '', phone: '', company: '', message: '', agreed: false });
        setErrors({});
        setTouched({});
      }}
      style={{
        marginTop: '30px',
        padding: '14px 40px',
        backgroundColor: '#df1f26',
        color: 'white',
        border: 'none',
        borderRadius: '60px',
        fontSize: '18px',
        cursor: 'pointer',
        fontFamily: 'Source Sans Pro, sans-serif',
      }}
    >
      Send Another
    </button>
  </motion.div>
          ) : (
            <>
              <h2 style={{ fontSize: '32px', fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, marginBottom: '40px', color: '#111' }}>
                Send Us a Message
              </h2>

              {/* Row 1 */}
              <div style={{ display: 'flex', gap: '20px', marginBottom: '24px' }}>
                <div style={{ flex: 1 }}>
                  <label style={labelStyle}>First Name*</label>
                  <input
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    onBlur={() => handleBlur('firstName')}
                    style={inputStyle('firstName')}
                    onFocus={e => { if (!errors.firstName) e.target.style.borderColor = '#df1f26'; }}
                  />
                  <AnimatePresence>
                    {errors.firstName && (
                      <motion.p
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        style={errorStyle}
                      >
                        ⚠️ {errors.firstName}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
                <div style={{ flex: 1 }}>
                  <label style={labelStyle}>Last Name*</label>
                  <input
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    onBlur={() => handleBlur('lastName')}
                    style={inputStyle('lastName')}
                    onFocus={e => { if (!errors.lastName) e.target.style.borderColor = '#df1f26'; }}
                  />
                  <AnimatePresence>
                    {errors.lastName && (
                      <motion.p
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        style={errorStyle}
                      >
                        ⚠️ {errors.lastName}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Row 2 */}
              <div style={{ display: 'flex', gap: '20px', marginBottom: '24px' }}>
                <div style={{ flex: 1 }}>
                  <label style={labelStyle}>Email Address*</label>
                  <input
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={() => handleBlur('email')}
                    style={inputStyle('email')}
                    onFocus={e => { if (!errors.email) e.target.style.borderColor = '#df1f26'; }}
                  />
                  <AnimatePresence>
                    {errors.email && (
                      <motion.p
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        style={errorStyle}
                      >
                        ⚠️ {errors.email}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
                <div style={{ flex: 1 }}>
                  <label style={labelStyle}>Phone Number*</label>
                  <input
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    onBlur={() => handleBlur('phone')}
                    style={inputStyle('phone')}
                    onFocus={e => { if (!errors.phone) e.target.style.borderColor = '#df1f26'; }}
                  />
                  <AnimatePresence>
                    {errors.phone && (
                      <motion.p
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        style={errorStyle}
                      >
                        ⚠️ {errors.phone}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Company */}
              <div style={{ marginBottom: '24px' }}>
                <label style={labelStyle}>Company Name</label>
                <input
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  style={{
                    ...inputStyle('company'),
                    border: '2px solid #ffdede',
                    backgroundColor: '#fff5f5',
                  }}
                  onFocus={e => e.target.style.borderColor = '#df1f26'}
                  onBlur={e => e.target.style.borderColor = '#ffdede'}
                />
              </div>

              {/* Message */}
              <div style={{ marginBottom: '24px' }}>
                <label style={labelStyle}>Message*</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onBlur={() => handleBlur('message')}
                  rows={5}
                  style={{
                    ...inputStyle('message'),
                    resize: 'vertical',
                  }}
                  onFocus={e => { if (!errors.message) e.target.style.borderColor = '#df1f26'; }}
                />
                <AnimatePresence>
                  {errors.message && (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      style={errorStyle}
                    >
                      ⚠️ {errors.message}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              {/* Checkbox */}
              <div style={{ marginBottom: '32px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <input
                    type="checkbox"
                    checked={formData.agreed}
                    onChange={e => {
                      const updated = { ...formData, agreed: e.target.checked };
                      setFormData(updated);
                      if (touched.agreed) {
                        const newErrors = validate(updated);
                        setErrors(prev => ({ ...prev, agreed: newErrors.agreed }));
                      }
                    }}
                    style={{ width: '18px', height: '18px', accentColor: '#df1f26', cursor: 'pointer' }}
                  />
                  <span style={{ fontSize: '14px', color: '#555', fontFamily: 'Roboto, sans-serif' }}>
                    I agree to the processing of personal data according to the{' '}
                    <span style={{ color: '#df1f26', cursor: 'pointer', textDecoration: 'underline' }}>
                      Privacy Policy
                    </span>
                  </span>
                </div>
                <AnimatePresence>
                  {errors.agreed && (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      style={errorStyle}
                    >
                      ⚠️ {errors.agreed}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              {/* Submit Button */}
              <motion.button
                whileHover={{ scale: 1.02, backgroundColor: '#b91520' }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSubmit}
                style={{
                  width: '100%',
                  padding: '18px',
                  backgroundColor: '#df1f26',
                  color: 'white',
                  border: 'none',
                  borderRadius: '60px',
                  fontSize: '20px',
                  fontFamily: 'Source Sans Pro, sans-serif',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Send Message
              </motion.button>
            </>
          )}
        </motion.div>

        {/* Contact Info Card */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          style={{
            flex: 1,
            backgroundColor: 'white',
            borderRadius: '24px',
            padding: '50px 40px',
            border: '2px solid #df1f26',
            boxShadow: '0px 8px 30px rgba(223, 31, 38, 0.1)',
          }}
        >
          <h2 style={{ fontSize: '28px', fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, marginBottom: '40px', color: '#111' }}>
            Contact Information
          </h2>

          {[
            { icon: 'email-svg', title: 'Email Address', value: 'team@zapygo.com' },
            { icon: 'phone-svg', title: 'Phone Number', value: '+91 8800908227' },
            { icon: 'location-svg', title: 'Office Address', value: 'Om Chambers, 648/A, 4th Floor, Binnamangala 1st Stage, Indiranagar, Bangalore – 560038' },
          ].map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + index * 0.15 }}
              style={{ display: 'flex', gap: '16px', marginBottom: '32px', alignItems: 'flex-start' }}
            >
              {item.icon === 'email-svg' ? (
  <svg width="36" height="36" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
    <defs>
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#000000"/>
        <stop offset="100%" stopColor="#1a1a1a"/>
      </linearGradient>
      <linearGradient id="mail" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ff1a1a"/>
        <stop offset="100%" stopColor="#990000"/>
      </linearGradient>
      <filter id="redGlow">
        <feGaussianBlur stdDeviation="5" result="blur"/>
        <feMerge>
          <feMergeNode in="blur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>
    <circle cx="100" cy="100" r="90" fill="url(#bg)"/>
    <g filter="url(#redGlow)">
      <rect x="50" y="75" width="100" height="55" rx="10" fill="url(#mail)"/>
      <path d="M50 75 L100 110 L150 75" fill="none" stroke="#ffffff" strokeWidth="2.5"/>
      <path d="M50 130 L90 100" stroke="#330000" strokeWidth="2"/>
      <path d="M150 130 L110 100" stroke="#330000" strokeWidth="2"/>
    </g>
    <circle cx="100" cy="100" r="90" stroke="#ff1a1a" strokeWidth="2" fill="none" opacity="0.4">
      <animate attributeName="r" values="90;100;90" dur="2s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0.4;0;0.4" dur="2s" repeatCount="indefinite"/>
    </circle>
    <circle cx="145" cy="65" r="7" fill="#ff1a1a">
      <animate attributeName="r" values="7;10;7" dur="1.2s" repeatCount="indefinite"/>
    </circle>
  </svg>
) : item.icon === 'phone-svg' ? (
  <svg width="36" height="36" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
    <defs>
      <linearGradient id="phoneBg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#000000"/>
        <stop offset="100%" stopColor="#1a1a1a"/>
      </linearGradient>
      <linearGradient id="phoneRedGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ff1a1a"/>
        <stop offset="100%" stopColor="#990000"/>
      </linearGradient>
      <filter id="phoneGlow">
        <feGaussianBlur stdDeviation="3" result="blur"/>
        <feMerge>
          <feMergeNode in="blur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>
    <circle cx="100" cy="100" r="90" fill="url(#phoneBg)"/>
    <g transform="translate(5,5) scale(0.9)" filter="url(#phoneGlow)" fill="url(#phoneRedGrad)">
      <path d="M72 60 Q78 50 88 55 L105 70 Q112 75 108 83 L98 95 Q110 115 130 125 L142 115 Q150 110 155 118 L165 135 Q170 145 160 150 Q140 160 110 135 Q80 110 60 80 Q55 70 65 65 Z"/>
    </g>
    <g stroke="#ff1a1a" strokeWidth="2" fill="none">
      <path d="M125 65 Q145 85 125 105">
        <animate attributeName="opacity" values="1;0;1" dur="1.5s" repeatCount="indefinite"/>
      </path>
      <path d="M135 55 Q165 85 135 115">
        <animate attributeName="opacity" values="1;0;1" dur="1.5s" begin="0.3s" repeatCount="indefinite"/>
      </path>
    </g>
    <circle cx="100" cy="100" r="90" stroke="#ff1a1a" strokeWidth="1.5" fill="none" opacity="0.3">
      <animate attributeName="r" values="90;100;90" dur="2s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0.3;0;0.3" dur="2s" repeatCount="indefinite"/>
    </circle>
  </svg>
) : item.icon === 'location-svg' ? (
  <svg width="36" height="36" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
    <defs>
      <linearGradient id="locBg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#000000"/>
        <stop offset="100%" stopColor="#1a1a1a"/>
      </linearGradient>
      <linearGradient id="locPinGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ff1a1a"/>
        <stop offset="100%" stopColor="#990000"/>
      </linearGradient>
      <filter id="locGlow">
        <feGaussianBlur stdDeviation="3" result="blur"/>
        <feMerge>
          <feMergeNode in="blur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>
    <circle cx="100" cy="100" r="90" fill="url(#locBg)"/>
    <g transform="translate(0,5)" filter="url(#locGlow)">
      <path d="M100 50 C75 50, 60 70, 60 90 C60 120, 100 150, 100 150 C100 150, 140 120, 140 90 C140 70, 125 50, 100 50 Z"
            fill="url(#locPinGrad)"/>
      <circle cx="100" cy="90" r="12" fill="#000000"/>
    </g>
    <circle cx="100" cy="100" r="90" stroke="#ff1a1a" strokeWidth="1.5" fill="none" opacity="0.3">
      <animate attributeName="r" values="90;100;90" dur="2s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0.3;0;0.3" dur="2s" repeatCount="indefinite"/>
    </circle>
    <ellipse cx="100" cy="155" rx="20" ry="6" fill="#ff1a1a" opacity="0.5">
      <animate attributeName="rx" values="20;30;20" dur="1.5s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0.5;0;0.5" dur="1.5s" repeatCount="indefinite"/>
    </ellipse>
  </svg>
) : (
  <span style={{ fontSize: '24px' }}>{item.icon}</span>
)}
              <div>
                <p style={{ fontWeight: 700, fontSize: '16px', margin: '0 0 4px 0', color: '#111', fontFamily: 'Roboto, sans-serif' }}>
                  {item.title}
                </p>
                <p style={{ fontSize: '15px', color: '#555', margin: 0, fontFamily: 'Roboto, sans-serif', lineHeight: '1.6' }}>
                  {item.value}
                </p>
              </div>
            </motion.div>
          ))}

          <div style={{ height: '2px', backgroundColor: '#ffdede', margin: '32px 0' }} />

          <h3 style={{ fontSize: '20px', fontFamily: 'Space Grotesk, sans-serif', fontWeight: 700, marginBottom: '16px', color: '#111' }}>
            Working Hours
          </h3>
          {[
            'Monday - Friday: 9:00 AM – 6:00 PM',
            'Saturday: 9:00 AM – 1:00 PM',
            'Sunday: Closed',
            'Customer Support: 24/7',
          ].map((line, i) => (
            <p key={i} style={{ fontSize: '15px', color: '#555', margin: '0 0 8px 0', fontFamily: 'Roboto, sans-serif' }}>
              {line}
            </p>
          ))}
        </motion.div>
      </div>
      <Footer />
    </div>
  );
}