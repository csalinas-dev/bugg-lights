"use client";

import React from 'react';
import { Box, Typography, Grid } from '@mui/material';
import Image from 'next/image';
import { Glass } from '@/components/Glass';

const PlanYourVisit = () => {

  const guidelines = [
    {
      alt: 'Cartoon penguin in an orange safety vest holding a No Parking sign and traffic cone at The Bugg Lights display.',
      image: '/toons/penguin-no-parking.png',
      title: 'Parking',
      desc: 'Park along nearby residential streets. Please don\'t block driveways. Avoid parking in front of The Bugg House (marked with traffic cones) and do not park in front of our neighbor\'s home that is also decorated (7727 Don Dr NE).',
    },
    {
      alt: 'Cartoon adult penguin quietly shushing a small penguin to remind visitors to keep noise down at The Bugg Lights.',
      image: '/toons/penguins-shushing.png',
      title: 'Be a Good Neighbor',
      desc: 'Keep volume reasonable and help us maintain a peaceful environment for the families who live here.',
    },
    {
      alt: 'Cartoon penguin directing guests with a \'Sidewalk Only\' sign at The Bugg Lights Christmas display.',
      image: '/toons/penguin-sidewalk-only.png',
      title: 'Sidewalks Only',
      desc: 'Stick to sidewalks and walking paths so everyone can explore the display safely.',
    },
    {
      alt: 'Cartoon parent penguin keeping tiny penguins close as a safety reminder for families visiting The Bugg Lights.',
      image: '/toons/penguin-watching-kids.png',
      title: 'Watch the Little Ones',
      desc: 'Keep children close and avoid touching the displays. Some pieces are old, delicate, and a little pokey. Staying hands off keeps everyone safe.',
    },
    {
      alt: 'Cartoon penguin placing a canned good into a Storehouse donation box at The Bugg Lights food drive.',
      image: '/toons/penguin-food-donation.png',
      title: 'Optional Food Drive Items',
      desc: 'If you\'d like to give, we encourage non-perishable food donations to support local families this season.',
    },
  ];

  return (
    <Box
      sx={{
        width: '100%',
        paddingTop: '120px',
        paddingBottom: '120px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 4
      }}
    >
      <Glass sx={{ p: { xs: '1.5rem', md: "3rem", xl: "3rem 6rem" }, textAlign: "center" }}>
        <Typography variant="h3" gutterBottom>
          Plan Your Visit
        </Typography>
        <Typography variant="body1" gutterBottom>
          The Bugg Lights shine every night from Thanksgiving to New Year&apos;s. Hours are 5:30pm to 9pm Sunday through Thursday, 5:30pm to 10pm on Fridays and Saturdays, and 5pm to 11pm on Christmas Eve. Take your time as you walk through, enjoy the lights, snap photos, and soak in the holiday atmosphere while being mindful of the neighborhood.
        </Typography>
        <Typography variant="body1">Please tag us on social media @bugglights</Typography>
      </Glass>
      <Box sx={{ width: '100%', maxWidth: '600px' }}>
        <Image
          src="/posts/santa-visits.jpg"
          alt="Santa is coming to The Bugg Lights on Saturday, December 12, Saturday, December 19, and Thursday, December 24 (Christmas Eve). Bring the kids by to visit with him!"
          width={1080}
          height={1350}
          style={{ width: '100%', height: 'auto' }}
        />
      </Box>
      <Box sx={{ width: '100%', maxWidth: '600px' }}>
        <Image
          src="/posts/aces-fry-guy.jpg"
          alt="Food Truck Nights with Aces Fry Guy on the north side of The Bugg Lights: Friday, December 11 from 5:30 to 10pm, Saturday, December 12 from 7 to 10pm, Sunday, December 13 from 6 to 9pm, and December 18 through 24 from open to close. Serving fries, chicken, and tamales."
          width={1080}
          height={1350}
          style={{ width: '100%', height: 'auto' }}
        />
      </Box>
      <Grid container spacing={2}>
        {guidelines.map((item, index) => (
          <Grid item size={{ xs: 12, md: 4 }} key={index}>
            <Glass
              sx={{
                alignItems: 'center',
                display: 'flex',
                flexDirection: { xs: "column", md: "row" },
                gap: 2,
                height: '100%',
                p: { xs: "1.25rem 1.5rem", md: "1.5rem 1.25rem" },
              }}
            >
              <Image
                src={item.image}
                alt={item.alt}
                width={200}
                height={200}
                style={{
                  aspectRatio: 1 / 1,
                  filter: "drop-shadow(1px 2px 6px #df8c3840)",
                  objectFit: 'contain',
                }}
              />
              <Box sx={{ textAlign: { xs: "center", md: "left" } }}>
                <Typography variant="h6" sx={{ fontWeight: 'bold' }} gutterBottom>
                  {item.title}
                </Typography>
                <Typography variant="body2">
                  {item.desc}
                </Typography>
              </Box>
            </Glass>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default PlanYourVisit;