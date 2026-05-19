import React, { Component } from 'react';
import Footer from '@/components/Footer';
import Banner from '@/components/Banner';
import About from '@/components/About';
import Navbar from '@/components/Navbar';

class CampaignIndex extends Component {
  render() {
    return (
      <>
        <Navbar />
        <Banner />
        <About />
        <Footer />
      </>
    );
  }
}

export default CampaignIndex;
