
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
  gold: '#EC9B14',
  dark: '#02150F',
  light: '#F4F4F4',
  green: '#0f4622',
  muted: 'rgba(244,244,244,0.88)',
};

// =============================================
// ABOUT US CONTENT
// =============================================

const sections = [
  {
    icon: InfoIcon,
    title: 'Who We Are',
    content:
      "Golden Generation DT Sacco, formerly Mufate ‘G’ Sacco, is a progressive and member-driven financial cooperative founded in 1987. We have rebranded from MUFATE G Sacco to expand, modernize and serve more members.",
  },
  {
    icon: FlagIcon,
    title: 'Our Mission',
    content:
      'To empower our customers economically through mobilization of resources and provision of quality, diversified and competitive financial solutions.',
  },
  {
    icon: VisibilityIcon,
    title: 'Our Vision',
    content:
      'To be a leading financial service provider nationally.',
  },
];

// =============================================
// MAIN ABOUT US COMPONENT
// =============================================

const AboutUsSection = () => {
  return (
    <Box
      component="section"
      id="about-us"
      sx={{
        position: 'relative',
        width: '100%',
        py: { xs: 8, sm: 10, md: 12 },
        bgcolor: BRAND.dark,
        overflow: 'hidden',
        isolation: 'isolate',
      }}
    >

      {/* =====================================
          BACKGROUND LIGHTING
      ===================================== */}

      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          zIndex: -1,
          pointerEvents: 'none',
          background: `
            radial-gradient(
              ellipse at 10% 25%,
              rgba(236,155,20,0.09),
              transparent 35%
            ),
            radial-gradient(
              ellipse at 90% 70%,
              rgba(31,79,46,0.32),
              transparent 40%
            ),
            radial-gradient(
              ellipse at 50% 50%,
              rgba(255,255,255,0.015),
              transparent 65%
            )
          `,
        }}
      />

      {/* =====================================
          TOP LEFT GOLD DECORATION
      ===================================== */}

      <Box
        sx={{
          position: 'absolute',
          top: -160,
          left: -120,
          width: { xs: 300, md: 550 },
          height: 300,
          border: `3px solid ${BRAND.gold}`,
          borderRadius: '50%',
          transform: 'rotate(-28deg)',
          opacity: 0.7,
          pointerEvents: 'none',
          boxShadow: '0 0 20px rgba(236,155,20,0.2)',
        }}
      />

      {/* =====================================
          RIGHT GOLD DECORATION
      ===================================== */}

      <Box
        sx={{
          position: 'absolute',
          top: 100,
          right: -240,
          width: { xs: 350, md: 650 },
          height: 200,
          borderTop: '2px solid rgba(236,155,20,0.55)',
          borderRadius: '50%',
          transform: 'rotate(-20deg)',
          pointerEvents: 'none',
        }}
      />

      {/* =====================================
          BOTTOM GOLD DECORATION
      ===================================== */}

      <Box
        sx={{
          position: 'absolute',
          bottom: -210,
          right: -100,
          width: { xs: 350, md: 600 },
          height: 300,
          borderTop: `3px solid ${BRAND.gold}`,
          borderRadius: '50%',
          transform: 'rotate(-15deg)',
          opacity: 0.6,
          pointerEvents: 'none',
        }}
      />

      {/* =====================================
          MAIN CONTENT CONTAINER
      ===================================== */}

      <Container
        maxWidth="lg"
        sx={{
          position: 'relative',
          zIndex: 1,
        }}
      >

        {/* =====================================
            SECTION HEADER
        ===================================== */}

        <Stack
          alignItems="center"
          textAlign="center"
          spacing={1.5}
          sx={{
            mb: { xs: 5, md: 6 },
          }}
        >

          {/* BRAND BADGE */}

          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 1.2,
              px: 2.2,
              py: 0.8,
              borderRadius: '50px',
              background: 'rgba(2,21,15,0.65)',
              border: `1px solid ${BRAND.gold}`,
              boxShadow:
                '0 0 12px rgba(236,155,20,0.12)',
            }}
          >

            <Box
              sx={{
                width: 9,
                height: 9,
                borderRadius: '50%',
                bgcolor: BRAND.gold,
                boxShadow: `0 0 10px ${BRAND.gold}`,
              }}
            />

            <Typography
              sx={{
                color: BRAND.gold,
                fontWeight: 800,
                fontSize: {
                  xs: '0.65rem',
                  md: '0.85rem',
                },
                letterSpacing: 1.5,
                textTransform: 'uppercase',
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
              fontFamily: 'Georgia, serif',
              fontWeight: 700,
              fontSize: {
                xs: '2.4rem',
                sm: '3rem',
                md: '3.5rem',
              },
              lineHeight: 1.15,
              letterSpacing: '-1px',
            }}
          >
            Who We Are
          </Typography>

          {/* MAIN GOLD DIVIDER */}

          <Box
            sx={{
              width: 90,
              height: 5,
              borderRadius: 5,
              bgcolor: BRAND.gold,
              boxShadow:
                '0 0 12px rgba(236,155,20,0.3)',
            }}
          />

          {/* INTRODUCTORY TEXT */}

          <Typography
            sx={{
              maxWidth: 650,
              color: BRAND.muted,
              fontSize: {
                xs: '0.85rem',
                sm: '0.95rem',
                md: '1rem',
              },
              lineHeight: 1.7,
              fontStyle: 'italic',
              mt: 1,
            }}
          >
            Building financial prosperity through trust,
            innovation and member empowerment since 1987.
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
              sm: 'repeat(2, minmax(0, 1fr))',
              md: 'repeat(3, minmax(0, 1fr))',
            },

            gap: {
              xs: 3,
              md: 2.5,
            },

            alignItems: 'stretch',
          }}
        >

          {sections.map((item, index) => {

            const Icon = item.icon;

            return (

              <motion.div
                key={item.title}
                initial={{
                  opacity: 0,
                  y: 30,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.15,
                }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.12,
                  ease: 'easeOut',
                }}
                style={{
                  height: '100%',
                }}
              >

                <Box
                  sx={{
                    position: 'relative',

                    height: '100%',

                    minHeight: {
                      xs: 310,
                      sm: 320,
                      md: 365,
                    },

                    display: 'flex',
                    flexDirection: 'column',

                    p: {
                      xs: 3,
                      sm: 2.8,
                      md: 3.2,
                    },

                    borderRadius: '22px',
                    overflow: 'hidden',

                    // GLASSMORPHISM BACKGROUND

                    background: `
                      linear-gradient(
                        135deg,
                        rgba(255,255,255,0.11) 0%,
                        rgba(31,79,46,0.22) 35%,
                        rgba(2,21,15,0.72) 100%
                      )
                    `,

                    backdropFilter: 'blur(18px)',
                    WebkitBackdropFilter: 'blur(18px)',

                    // GOLD GLASS BORDER

                    border:
                      '1px solid rgba(236,155,20,0.75)',

                    boxShadow: `
                      0 8px 30px rgba(0,0,0,0.25),
                      inset 0 1px 2px rgba(255,255,255,0.25),
                      0 0 12px rgba(236,155,20,0.08)
                    `,

                    transition: 'all 0.35s ease',

                    // GLASS REFLECTION

                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '42%',

                      background: `
                        linear-gradient(
                          145deg,
                          rgba(255,255,255,0.14),
                          transparent 65%
                        )
                      `,

                      pointerEvents: 'none',
                      zIndex: 0,
                    },

                    // GOLD WAVE AT CARD BOTTOM

                    '&::after': {
                      content: '""',
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      width: '100%',
                      height: 65,

                      background: `
                        linear-gradient(
                          165deg,
                          transparent 25%,
                          rgba(236,155,20,0.12) 26%,
                          rgba(236,155,20,0.75) 65%,
                          transparent 67%
                        )
                      `,

                      clipPath:
                        'polygon(0 20%, 40% 85%, 75% 65%, 100% 100%, 100% 100%, 0 100%)',

                      pointerEvents: 'none',
                      zIndex: 0,
                    },

                    // HOVER EFFECT

                    '&:hover': {
                      transform: 'translateY(-7px)',
                      borderColor: BRAND.gold,

                      boxShadow: `
                        0 15px 40px rgba(0,0,0,0.35),
                        0 0 20px rgba(236,155,20,0.18),
                        inset 0 1px 2px rgba(255,255,255,0.3)
                      `,
                    },
                  }}
                >

                  {/* CARD INNER CONTENT */}

                  <Box
                    sx={{
                      position: 'relative',
                      zIndex: 1,

                      display: 'flex',
                      flexDirection: 'column',

                      height: '100%',
                    }}
                  >

                    {/* ICON */}

                    <Box
                      sx={{
                        width: 65,
                        height: 65,

                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',

                        borderRadius: '17px',

                        background: `
                          linear-gradient(
                            145deg,
                            rgba(236,155,20,0.2),
                            rgba(2,21,15,0.75)
                          )
                        `,

                        border:
                          '1.5px solid rgba(236,155,20,0.9)',

                        boxShadow:
                          '0 0 15px rgba(236,155,20,0.12)',

                        mb: 2,
                      }}
                    >

                      <Icon
                        sx={{
                          color: BRAND.gold,
                          fontSize: '2.3rem',
                        }}
                      />

                    </Box>

                    {/* CARD HEADING */}

                    <Typography
                      component="h3"
                      sx={{
                        color: BRAND.gold,

                        fontSize: {
                          xs: '1.15rem',
                          md: '1.3rem',
                        },

                        fontWeight: 900,
                        textTransform: 'uppercase',
                        letterSpacing: 0.5,
                        mb: 1.5,
                      }}
                    >
                      {item.title}
                    </Typography>

                    {/* CARD DESCRIPTION */}

                    <Typography
                      sx={{
                        color: BRAND.light,

                        fontSize: {
                          xs: '0.88rem',
                          md: '0.91rem',
                        },

                        lineHeight: 1.65,
                        fontWeight: 400,
                        opacity: 0.92,
                      }}
                    >
                      {item.content}
                    </Typography>

                    {/* CIRCULAR ARROW */}

                    <Box
                      sx={{
                        display: 'flex',
                        justifyContent: 'flex-end',
                        mt: 'auto',
                        pt: 2,
                      }}
                    >

                      <Box
                        sx={{
                          width: 37,
                          height: 37,

                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',

                          borderRadius: '50%',

                          border: `2px solid ${BRAND.gold}`,

                          color: BRAND.gold,

                          transition: 'all 0.3s ease',

                          '&:hover': {
                            bgcolor: BRAND.gold,
                            color: BRAND.dark,
                          },
                        }}
                      >

                        <ArrowForwardIcon
                          sx={{
                            fontSize: '1.3rem',
                          }}
                        />

                      </Box>

                    </Box>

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
