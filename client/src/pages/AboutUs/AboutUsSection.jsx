import React from 'react';
import {
  Box,
  Typography,
  Container,
  Stack,
} from '@mui/material';
import InfoIcon from '@mui/icons-material/Info';
import FlagIcon from '@mui/icons-material/Flag';
import VisibilityIcon from '@mui/icons-material/Visibility';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { motion } from 'framer-motion';

// =============================================
// GOLDEN GENERATION DT SACCO BRAND COLOURS
// =============================================

const BRAND = {
  gold: '#F2A918',
  goldBright: '#FFD35A',
  goldDeep: '#B57206',
  dark: '#02150D',
  emerald: '#02110a',
  light: '#F5F6F5',
  muted: 'rgba(245, 246, 245, 0.86)',
};

// =============================================
// ABOUT US CONTENT
// =============================================

const sections = [
  {
    id: 'who-we-are',
    icon: InfoIcon,
    title: 'WHO WE ARE',
    content:
      "Golden Generation DT Sacco, formerly Mufate ‘G’ Sacco, is a progressive and member-driven financial cooperative founded in 1987. We have rebranded from MUFATE G Sacco to expand, modernize and serve more members.",
  },
  {
    id: 'our-mission',
    icon: FlagIcon,
    title: 'OUR MISSION',
    content:
      'To empower our customers economically through mobilization of resources and provision of quality, diversified and competitive financial solutions.',
  },
  {
    id: 'our-vision',
    icon: VisibilityIcon,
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
// CARD BOTTOM WAVE SVG (MATCHING MOCKUP)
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
      height: { xs: 68, md: 78 },
      pointerEvents: 'none',
      zIndex: 1,
    }}
  >
    <defs>
      <linearGradient id={`waveGoldMain-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#9B5E05" stopOpacity="0.85" />
        <stop offset="28%" stopColor="#FFD86B" stopOpacity="0.98" />
        <stop offset="68%" stopColor="#D68B0B" stopOpacity="0.88" />
        <stop offset="100%" stopColor="#6D4103" stopOpacity="0.35" />
      </linearGradient>

      <linearGradient id={`waveGoldSub-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#F2A918" stopOpacity="0.1" />
        <stop offset="55%" stopColor="#FFE184" stopOpacity="0.7" />
        <stop offset="100%" stopColor="#F2A918" stopOpacity="0.15" />
      </linearGradient>

      <radialGradient id={`bottomSpark-${uid}`} cx="52%" cy="98%" r="48%">
        <stop offset="0%" stopColor="#FFF0B3" stopOpacity="0.95" />
        <stop offset="45%" stopColor="#F2A918" stopOpacity="0.35" />
        <stop offset="100%" stopColor="#F2A918" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* Secondary thin wave */}
    <path
      d="M0 58 C105 88 225 46 420 82 L420 96 L0 96 Z"
      fill={`url(#waveGoldSub-${uid})`}
    />

    {/* Main sweeping gold wave */}
    <path
      d="M0 44 C82 96 196 86 305 56 C355 42 392 48 420 62 L420 96 L0 96 Z"
      fill={`url(#waveGoldMain-${uid})`}
    />

    {/* Bottom rim highlight */}
    <ellipse
      cx="220"
      cy="95"
      rx="165"
      ry="10"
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
          {/* BRAND PILL BADGE */}
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 1.1,
              px: 2.4,
              py: 0.75,
              borderRadius: '999px',
              bgcolor: 'rgba(6, 28, 17, 0.85)',
              border: `1.5px solid rgba(242, 169, 24, 0.85)`,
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

          {/* MAIN TITLE */}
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

          {/* GOLD BAR DIVIDER */}
          <Box
            sx={{
              width: { xs: 84, md: 108 },
              height: 5,
              borderRadius: 999,
              background: 'linear-gradient(90deg, #D58B0B 0%, #FFD35A 50%, #D58B0B 100%)',
              boxShadow: '0 0 16px rgba(242, 169, 24, 0.45)',
              mt: 0.4,
            }}
          />

          {/* SUBTITLE */}
          <Typography
            sx={{
              maxWidth: 640,
              color: BRAND.muted,
              fontFamily: '"Playfair Display", Georgia, serif',
              fontStyle: 'italic',
              fontWeight: 400,
              fontSize: { xs: '0.92rem', sm: '1.05rem', md: '1.14rem' },
              lineHeight: 1.55,
              pt: 0.8,
            }}
          >
            Building financial prosperity through trust, innovation and member
            empowerment since 1987.
          </Typography>
        </Stack>

        {/* =====================================
            THREE GLASSMORPHISM CARDS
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
          {sections.map((item, index) => {
            const Icon = item.icon;

            return (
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
                    minHeight: { xs: 340, md: 410 },
                    display: 'flex',
                    flexDirection: 'column',
                    p: { xs: 3, sm: 3.4, md: 3.6 },
                    pb: { xs: 8.5, md: 9.5 },
                    borderRadius: '26px',
                    overflow: 'hidden',
                    cursor: onCardClick ? 'pointer' : 'default',

                    // Deep emerald glass body
                    background: `
                      linear-gradient(
                        160deg,
                        rgba(24, 96, 56, 0.34) 0%,
                        rgba(7, 36, 21, 0.72) 48%,
                        rgba(3, 18, 11, 0.92) 100%
                      )
                    `,
                    backdropFilter: 'blur(16px)',
                    WebkitBackdropFilter: 'blur(16px)',

                    // Glowing gold outer rim
                    border: '1.5px solid rgba(242, 169, 24, 0.72)',
                    boxShadow: `
                      0 18px 42px rgba(0, 0, 0, 0.55),
                      0 0 22px rgba(242, 169, 24, 0.16),
                      inset 0 0 0 1px rgba(255, 224, 130, 0.25),
                      inset 0 1px 18px rgba(255, 255, 255, 0.12)
                    `,
                    transition: 'transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease',

                    // Subtle diagonal glass sheen
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: '-18%',
                      left: '-22%',
                      width: '125%',
                      height: '62%',
                      transform: 'rotate(-16deg)',
                      background: `
                        linear-gradient(
                          180deg,
                          rgba(255, 255, 255, 0.14) 0%,
                          rgba(255, 255, 255, 0.03) 60%,
                          transparent 100%
                        )
                      `,
                      pointerEvents: 'none',
                      zIndex: 0,
                    },

                    // Top-left glass specular glint (matching mockup)
                    '&::after': {
                      content: '""',
                      position: 'absolute',
                      top: 10,
                      left: 12,
                      width: 44,
                      height: 14,
                      borderRadius: '999px',
                      transform: 'rotate(-36deg)',
                      background: 'linear-gradient(90deg, rgba(255,255,255,0.75), rgba(255,255,255,0.05))',
                      filter: 'blur(0.6px)',
                      pointerEvents: 'none',
                      zIndex: 2,
                    },

                    '&:hover': {
                      transform: 'translateY(-6px)',
                      borderColor: BRAND.goldBright,
                      boxShadow: `
                        0 24px 52px rgba(0, 0, 0, 0.65),
                        0 0 30px rgba(242, 169, 24, 0.28),
                        inset 0 0 0 1px rgba(255, 224, 130, 0.4)
                      `,
                      '& .card-arrow-btn': {
                        bgcolor: BRAND.gold,
                        color: BRAND.dark,
                        boxShadow: '0 0 14px rgba(242, 169, 24, 0.55)',
                      },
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
                      height: '100%',
                    }}
                  >
                    {/* ICON BOX */}
                    <Box
                      sx={{
                        width: 68,
                        height: 68,
                        borderRadius: '16px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        background: `
                          linear-gradient(
                            160deg,
                            rgba(242, 169, 24, 0.22) 0%,
                            rgba(5, 26, 15, 0.88) 100%
                          )
                        `,
                        border: '1.5px solid rgba(242, 169, 24, 0.85)',
                        boxShadow: `
                          0 0 18px rgba(242, 169, 24, 0.22),
                          inset 0 1px 6px rgba(255, 224, 130, 0.25)
                        `,
                        mb: 3,
                      }}
                    >
                      <Icon
                        sx={{
                          color: BRAND.gold,
                          fontSize: '2.35rem',
                          filter: 'drop-shadow(0 0 6px rgba(242, 169, 24, 0.35))',
                        }}
                      />
                    </Box>

                    {/* HEADING */}
                    <Typography
                      component="h3"
                      sx={{
                        color: BRAND.gold,
                        fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
                        fontWeight: 900,
                        fontSize: { xs: '1.25rem', md: '1.42rem' },
                        letterSpacing: '0.03em',
                        textTransform: 'uppercase',
                        mb: 1.75,
                      }}
                    >
                      {item.title}
                    </Typography>

                    {/* BODY COPY */}
                    <Typography
                      sx={{
                        color: BRAND.light,
                        fontSize: { xs: '0.94rem', md: '1rem' },
                        lineHeight: 1.62,
                        fontWeight: 400,
                        opacity: 0.94,
                      }}
                    >
                      {item.content}
                    </Typography>
                  </Box>

                  {/* BOTTOM WAVE */}
                  <CardBottomWave uid={item.id} />

                  {/* BOTTOM-RIGHT CIRCULAR ARROW */}
                  <Box
                    className="card-arrow-btn"
                    aria-hidden="true"
                    sx={{
                      position: 'absolute',
                      right: { xs: 20, md: 24 },
                      bottom: { xs: 18, md: 22 },
                      zIndex: 3,
                      width: 38,
                      height: 38,
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      bgcolor: 'rgba(2, 19, 11, 0.55)',
                      border: `2px solid ${BRAND.gold}`,
                      color: BRAND.gold,
                      boxShadow: '0 0 12px rgba(242, 169, 24, 0.25)',
                      transition: 'all 0.25s ease',
                    }}
                  >
                    <ArrowForwardIcon sx={{ fontSize: '1.25rem', strokeWidth: 1.2 }} />
                  </Box>
                </Box>
              </motion.div>
            );
          })}
        </Box>
      </Container>
    </Box>
  );
};

export default AboutUsSection;