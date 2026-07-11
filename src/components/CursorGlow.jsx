import React, { useEffect, useState, useRef } from 'react';

const CursorGlow = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const requestRef = useRef();
  const particlesRef = useRef([]);

  // Check if device is mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const createParticle = (x, y) => {
    // Don't create particles on mobile
    if (isMobile) return;
    
    const particle = document.createElement('div');
    particle.className = 'particle';
    const angle = Math.random() * Math.PI * 2;
    const velocity = 50 + Math.random() * 50;
    const xMove = Math.cos(angle) * velocity;
    const yMove = Math.sin(angle) * velocity;
    particle.style.setProperty('--x', `${xMove}px`);
    particle.style.setProperty('--y', `${yMove}px`);
    particle.style.left = `${x}px`;
    particle.style.top = `${y}px`;
    document.body.appendChild(particle);
    
    setTimeout(() => {
      particle.remove();
    }, 4000);
  };

  useEffect(() => {
    // Don't set up cursor events on mobile
    if (isMobile) return;
    
    let rafId;
    
    const updatePosition = (e) => {
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
      
      rafId = requestAnimationFrame(() => {
        setPosition({ x: e.clientX, y: e.clientY });
      });
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      const isClickable = target.closest('button, a, .cursor-pointer, .glass-card, .project-card, .service-card, .team-card, [onclick]');
      setIsHovering(!!isClickable);
    };

    const handleClick = (e) => {
      setIsClicking(true);
      createParticle(e.clientX, e.clientY);
      setTimeout(() => setIsClicking(false), 200);
    };

    window.addEventListener('mousemove', updatePosition);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('click', handleClick);

    return () => {
      window.removeEventListener('mousemove', updatePosition);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('click', handleClick);
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
    };
  }, [isMobile]);

  // Don't render custom cursor on mobile devices
  if (isMobile) {
    return null;
  }

  return (
    <>
      <div
        className="custom-cursor"
        style={{
          transform: `translate3d(${position.x - 4}px, ${position.y - 4}px, 0) scale(${isClicking ? 0.8 : 1})`,
          transformOrigin: 'center center',
          background: isHovering ? '#8B5CF6' : '#3B82F6',
          boxShadow: isHovering ? '0 0 20px rgba(139, 92, 246, 0.5)' : '0 0 10px rgba(59, 130, 246, 0.5)',
        }}
      />
      <div
        className="custom-cursor-dot"
        style={{
          transform: `translate3d(${position.x - 20}px, ${position.y - 20}px, 0) scale(${isHovering ? 1.5 : 1})`,
          transformOrigin: 'center center',
          borderColor: isHovering ? '#8B5CF6' : 'rgba(59, 130, 246, 0.5)',
          background: isHovering ? 'rgba(139, 92, 246, 0.1)' : 'rgba(59, 130, 246, 0.05)',
          width: isHovering ? '50px' : '40px',
          height: isHovering ? '50px' : '40px',
        }}
      />
    </>
  );
};

export default CursorGlow;