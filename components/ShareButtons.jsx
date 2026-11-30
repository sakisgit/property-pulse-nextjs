'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
    FacebookShareButton,
    XShareButton,
    WhatsappShareButton,
    ViberShareButton,
    EmailShareButton,
    // The "Legacy" icons are the ones that support the `round` prop in react-share v6
    FacebookLegacyIcon as FacebookIcon,
    XLegacyIcon as XIcon,
    WhatsappLegacyIcon as WhatsappIcon,
    ViberLegacyIcon as ViberIcon,
    EmailLegacyIcon as EmailIcon
} from 'react-share';

// How long to wait for the Viber app to open before assuming it isn't installed
const APP_OPEN_TIMEOUT = 1500;

const ShareButtons = ({property}) => {
  const shareUrl = `${process.env.NEXT_PUBLIC_DOMAIN}/properties/${property._id}`;
  const [viberMessage, setViberMessage] = useState('');
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  // Viber has no web share page, only the app (viber:// link).
  // If the app opens, the browser loses focus / the page gets hidden.
  // If that doesn't happen within the timeout, the app isn't installed.
  const handleViberClick = (_event, link) => {
    setViberMessage('');
    clearTimeout(timerRef.current);

    let appOpened = false;
    const markOpened = () => { appOpened = true; };
    window.addEventListener('blur', markOpened, { once: true });
    document.addEventListener('visibilitychange', markOpened, { once: true });

    window.location.href = link;

    timerRef.current = setTimeout(() => {
      window.removeEventListener('blur', markOpened);
      document.removeEventListener('visibilitychange', markOpened);

      if (!appOpened) {
        setViberMessage('Viber is not installed on this device. Install the Viber app to share this property.');
        timerRef.current = setTimeout(() => setViberMessage(''), 5000);
      }
    }, APP_OPEN_TIMEOUT);
  };

  return (
    <>
      <h3 className="text-xl font-bold text-center pt-2">Share This Property:</h3>
      <div className='flex gap-3 justify-center pb-5 '>
        <FacebookShareButton
          url={shareUrl}
          quote={property.name}
          hashtag={`#${property.type.replace(/\s/g, '')}ForRent`}
        >
          <FacebookIcon
            size={40}
            round={true}
          />
        </FacebookShareButton>

        <XShareButton
          url={shareUrl}
          title={property.name}
          hashtags={[`${property.type.replace(/\s/g, '')}ForRent`]}
        >
          <XIcon
            size={40}
            round={true}
          />

        </XShareButton>

        <WhatsappShareButton
          url={shareUrl}
          message={property.name}
          separator='::'
        >
          <WhatsappIcon
            size={40}
            round={true}
          />
        </WhatsappShareButton>

        <ViberShareButton
          url={shareUrl}
          message={property.name}
          separator=' - '
          mobileBehavior='app'
          openShareDialogOnClick={false}
          onClick={handleViberClick}
          aria-label='Share on Viber'
        >

          <ViberIcon
            size={40}
            round={true}
          />
        </ViberShareButton>

        <EmailShareButton
          url={shareUrl}
          subject={property.name}
          body={`Check out this property listing: ${shareUrl}`}
        >

          <EmailIcon
            size={40}
            round={true}
          />
        </EmailShareButton>

      </div>

      {viberMessage && (
        <p role='alert' className='text-center text-sm text-red-500 pb-4'>
          {viberMessage}
        </p>
      )}
    </>

  );
};

export default ShareButtons;
