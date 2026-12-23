import React from 'react';
import {
  Box,
  Typography,
  Container,
  Stack,
} from '@mui/material';
import { motion } from 'framer-motion';

// =============================================
// GOLDEN GENERATION DT SACCO BRAND COLOURS
// =============================================

const BRAND = {
  gold: '#F2A918',
  goldBright: '#FFE37A',
  goldDeep: '#B57206',
  dark: '#02150D',
  cardBg: '#020D07',
  cardOlive: '#3D4D2B',
  cardGloss: '#9BA37E',
  light: '#F7F6F0',
  muted: 'rgba(247, 246, 240, 0.88)',
};

// =============================================
// ABOUT US CONTENT
// =============================================

const sections = [
  {
    id: 'who-we-are',
    title: 'WHO WE ARE',
    content:
      "Golden Generation DT Sacco, formerly Mufate ‘G’ Sacco, is a progressive and member-driven financial cooperative founded in 1987. We have rebranded from MUFATE G Sacco to expand, modernize and serve more members.",
  },
  {
    id: 'our-mission',
    title: 'OUR MISSION',
    content:
      'To empower our customers economically through mobilization of resources and provision of quality, diversified and competitive financial solutions.',
  },
  {
    id: 'our-vision',
    title: 'OUR VISION',
    content:
      'To be a leading financial service provider nationally.',
  },
];

// =============================================
// BACKGROUND SVG RIBBONS (MATCHING MOCKUP)
// =============================================

const BackgroundRibbons = () => (
  <Box
    component="svg"
    viewBox="0 0 1440 820"
    preserveAspectRatio="none"
    aria-hidden="true"
    sx={{
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      pointerEvents: 'none',
      zIndex: 0,
    }}
  >
    <defs>
      <linearGradient id="topLeftEmerald" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#011b0c" stopOpacity="0.85" />
        <stop offset="55%" stopColor="#08361E" stopOpacity="0.55" />
        <stop offset="100%" stopColor="#02150D" stopOpacity="0" />
      </linearGradient>

      <linearGradient id="goldRibbonGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#8F5704" stopOpacity="0.1" />
        <stop offset="35%" stopColor="#FFD257" stopOpacity="0.95" />
        <stop offset="70%" stopColor="#E69A10" stopOpacity="0.7" />
        <stop offset="100%" stopColor="#8F5704" stopOpacity="0.05" />
      </linearGradient>

      <linearGradient id="rightRibbonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#02160b" stopOpacity="0.15" />
        <stop offset="55%" stopColor="#F2A918" stopOpacity="0.55" />
        <stop offset="100%" stopColor="#02150D" stopOpacity="0" />
      </linearGradient>

      <filter id="goldGlow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="6" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>

    {/* Top-left emerald sweep */}
    <path
      d="M-40 -20 L340 -20 C220 90 120 175 -40 275 Z"
      fill="url(#topLeftEmerald)"
    />

    {/* Top-left glowing gold arc */}
    <path
      d="M-30 220 C110 125 220 45 365 -25"
      fill="none"
      stroke="url(#goldRibbonGrad)"
      strokeWidth="5"
      filter="url(#goldGlow)"
    />
    <path
      d="M-30 242 C125 142 245 55 405 -25"
      fill="none"
      stroke="rgba(242, 169, 24, 0.35)"
      strokeWidth="2"
    />

    {/* Right side sweeping curves */}
    <path
      d="M1480 355 C1280 410 1165 505 1040 650 L1480 650 Z"
      fill="#08331D"
      fillOpacity="0.45"
    />
    <path
      d="M1480 342 C1270 400 1150 498 1015 655"
      fill="none"
      stroke="url(#rightRibbonGrad)"
      strokeWidth="3.5"
    />
    <path
      d="M1480 430 C1330 475 1235 555 1135 675"
      fill="none"
      stroke="rgba(242, 169, 24, 0.25)"
      strokeWidth="1.5"
    />

    {/* Bottom-right gold ribbon */}
    <path
      d="M930 840 C1110 770 1285 735 1480 725 L1480 840 Z"
      fill="url(#goldRibbonGrad)"
      opacity="0.35"
    />
    <path
      d="M915 838 C1100 764 1280 728 1480 718"
      fill="none"
      stroke="url(#goldRibbonGrad)"
      strokeWidth="4"
      filter="url(#goldGlow)"
    />
  </Box>
);

// =============================================
// CARD BOTTOM WAVE SVG (GOLD, YELLOW & BROWN)
// =============================================

const CardBottomWave = ({ uid }) => (
  <Box
    component="svg"
    viewBox="0 0 420 96"
    preserveAspectRatio="none"
    aria-hidden="true"
    sx={{
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      width: '100%',
      height: { xs: 64, md: 76 },
      pointerEvents: 'none',
      zIndex: 1,
    }}
  >
    <defs>
      <linearGradient id={`waveGoldBrown-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#3B2105" stopOpacity="0.92" />
        <stop offset="32%" stopColor="#FFE680" stopOpacity="0.98" />
        <stop offset="68%" stopColor="#E69A10" stopOpacity="0.92" />
        <stop offset="100%" stopColor="#4E2B06" stopOpacity="0.65" />
      </linearGradient>

      <linearGradient id={`waveYellowSub-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#FFF0A8" stopOpacity="0.18" />
        <stop offset="55%" stopColor="#FFF2B2" stopOpacity="0.72" />
        <stop offset="100%" stopColor="#8A5208" stopOpacity="0.25" />
      </linearGradient>

      <radialGradient id={`bottomSpark-${uid}`} cx="50%" cy="98%" r="52%">
        <stop offset="0%" stopColor="#FFF7CC" stopOpacity="0.95" />
        <stop offset="48%" stopColor="#F2A918" stopOpacity="0.38" />
        <stop offset="100%" stopColor="#3B2105" stopOpacity="0" />
      </radialGradient>
    </defs>

    <path
      d="M0 56 C105 88 225 46 420 82 L420 96 L0 96 Z"
      fill={`url(#waveYellowSub-${uid})`}
    />

    <path
      d="M0 44 C82 96 196 86 305 56 C355 42 392 48 420 62 L420 96 L0 96 Z"
      fill={`url(#waveGoldBrown-${uid})`}
    />

    <ellipse
      cx="220"
      cy="95"
      rx="175"
      ry="11"
      fill={`url(#bottomSpark-${uid})`}
    />
  </Box>
);

// =============================================
// MAIN ABOUT US COMPONENT
// =============================================

const AboutUsSection = ({ onCardClick }) => {
  return (
    <Box
      component="section"
      id="about-us"
      sx={{
        position: 'relative',
        width: '100%',
        py: { xs: 8, sm: 10, md: 11 },
        background: `
          radial-gradient(ellipse 75% 55% at 50% 18%, rgba(16, 78, 44, 0.34), transparent 70%),
          radial-gradient(ellipse 55% 65% at 88% 72%, rgba(12, 62, 35, 0.32), transparent 70%),
          linear-gradient(180deg, #031A10 0%, #02130B 55%, #010E08 100%)
        `,
        overflow: 'hidden',
        isolation: 'isolate',
      }}
    >
      <BackgroundRibbons />

      <Container
        maxWidth="lg"
        sx={{
          position: 'relative',
          zIndex: 2,
          px: { xs: 2.5, sm: 3.5, md: 4 },
        }}
      >
        {/* =====================================
            SECTION HEADER
        ===================================== */}
        <Stack
          alignItems="center"
          textAlign="center"
          spacing={1.4}
          sx={{ mb: { xs: 5, md: 6.5 } }}
        >
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 1.1,
              px: 2.4,
              py: 0.75,
              borderRadius: '999px',
              bgcolor: 'rgba(6, 28, 17, 0.85)',
              border: '1.5px solid rgba(242, 169, 24, 0.85)',
              boxShadow: '0 0 18px rgba(242, 169, 24, 0.16)',
            }}
          >
            <Box
              sx={{
                width: 9,
                height: 9,
                borderRadius: '50%',
                bgcolor: BRAND.gold,
                boxShadow: '0 0 10px rgba(255, 211, 90, 0.85)',
              }}
            />
            <Typography
              sx={{
                color: BRAND.gold,
                fontWeight: 800,
                fontSize: { xs: '0.68rem', sm: '0.76rem' },
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                lineHeight: 1,
              }}
            >
              Discover Golden Generation
            </Typography>
          </Box>

          <Typography
            component="h2"
            sx={{
              color: BRAND.light,
              fontFamily: '"Playfair Display", Georgia, "Times New Roman", serif',
              fontWeight: 700,
              fontSize: { xs: '2.5rem', sm: '3.25rem', md: '3.85rem' },
              lineHeight: 1.08,
              letterSpacing: '-0.02em',
              textShadow: '0 4px 24px rgba(0, 0, 0, 0.45)',
            }}
          >
            Who We Are
          </Typography>

          <Typography
            sx={{
              maxWidth: 640,
              color: BRAND.muted,
              fontFamily: '"Playfair Display", Georgia, serif',
              fontStyle: 'italic',
              fontWeight: 400,
              fontSize: { xs: '0.92rem', sm: '1.05rem', md: '1.14rem' },
              lineHeight: 1.55,
              pt: 0.4,
            }}
          >
            Building financial prosperity through trust, innovation and member
            empowerment since 1987.
          </Typography>
        </Stack>

        {/* =====================================
            THREE GLASSMORPHISM CARDS (NO ICONS)
        ===================================== */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              md: 'repeat(3, minmax(0, 1fr))',
            },
            gap: { xs: 3, md: 3.2 },
            alignItems: 'stretch',
          }}
        >
          {sections.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ height: '100%' }}
            >
              <Box
                role={onCardClick ? 'button' : undefined}
                tabIndex={onCardClick ? 0 : undefined}
                onClick={onCardClick ? () => onCardClick(item) : undefined}
                onKeyDown={
                  onCardClick
                    ? (e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onCardClick(item);
                        }
                      }
                    : undefined
                }
                sx={{
                  position: 'relative',
                  height: '100%',
                  minHeight: { xs: 300, md: 350 },
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  p: { xs: 3.2, sm: 3.6, md: 4 },
                  pb: { xs: 7.5, md: 8.5 },
                  borderRadius: '26px',
                  overflow: 'hidden',
                  cursor: onCardClick ? 'pointer' : 'default',

                  // Sampled dark forest-green & muted olive-gold glass surface
                  background: `
                    radial-gradient(
                      115% 80% at 78% 12%,
                      rgba(155, 163, 126, 0.24) 0%,
                      rgba(61, 77, 43, 0.42) 44%,
                      transparent 74%
                    ),
                    linear-gradient(
                      160deg,
                      rgba(14, 34, 21, 0.96) 0%,
                      rgba(8, 25, 15, 0.95) 52%,
                      rgba(2, 13, 7, 0.98) 100%
                    )
                  `,
                  backdropFilter: 'blur(16px)',
                  WebkitBackdropFilter: 'blur(16px)',

                  border: '1.5px solid rgba(212, 179, 92, 0.72)',
                  boxShadow: `
                    0 18px 42px rgba(0, 0, 0, 0.62),
                    0 0 22px rgba(155, 163, 126, 0.16),
                    inset 0 0 0 1px rgba(155, 163, 126, 0.24),
                    inset 0 1px 18px rgba(255, 248, 214, 0.12)
                  `,
                  transition: 'transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease',

                  // Diagonal glass sheen matching sampled highlight
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: '-22%',
                    left: '-24%',
                    width: '135%',
                    height: '66%',
                    transform: 'rotate(-16deg)',
                    background: `
                      linear-gradient(
                        180deg,
                        rgba(155, 163, 126, 0.26) 0%,
                        rgba(61, 77, 43, 0.08) 55%,
                        transparent 100%
                      )
                    `,
                    pointerEvents: 'none',
                    zIndex: 0,
                  },

                  // Top-left specular glint
                  '&::after': {
                    content: '""',
                    position: 'absolute',
                    top: 10,
                    left: 12,
                    width: 48,
                    height: 15,
                    borderRadius: '999px',
                    transform: 'rotate(-36deg)',
                    background: 'linear-gradient(90deg, rgba(220,224,196,0.82), rgba(155,163,126,0.06))',
                    filter: 'blur(0.6px)',
                    pointerEvents: 'none',
                    zIndex: 2,
                  },

                  '&:hover': {
                    transform: 'translateY(-6px)',
                    borderColor: BRAND.goldBright,
                    boxShadow: `
                      0 24px 54px rgba(0, 0, 0, 0.7),
                      0 0 30px rgba(242, 169, 24, 0.26),
                      inset 0 0 0 1px rgba(255, 247, 204, 0.42)
                    `,
                  },
                }}
              >
                {/* CARD FOREGROUND */}
                <Box
                  sx={{
                    position: 'relative',
                    zIndex: 2,
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <Typography
                    component="h3"
                    sx={{
                      background: 'linear-gradient(90deg, #FFE885 0%, #F2A918 58%, #FFD257 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
                      fontWeight: 900,
                      fontSize: { xs: '1.3rem', md: '1.48rem' },
                      letterSpacing: '0.03em',
                      textTransform: 'uppercase',
                      mb: 1.8,
                    }}
                  >
                    {item.title}
                  </Typography>

                  <Typography
                    sx={{
                      color: BRAND.light,
                      fontSize: { xs: '0.96rem', md: '1.02rem' },
                      lineHeight: 1.66,
                      fontWeight: 400,
                      opacity: 0.96,
                      textShadow: '0 1px 10px rgba(0, 0, 0, 0.5)',
                    }}
                  >
                    {item.content}
                  </Typography>
                </Box>

                {/* BOTTOM WAVE */}
                <CardBottomWave uid={item.id} />
              </Box>
            </motion.div>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default AboutUsSection;