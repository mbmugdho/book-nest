import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../../Components/Header/Navbar';
import Footer from '../../Components/Footer/Footer';
import Container from '../../Components/Container/Container';

const Root = () => {
  return (
    <div>
      <Container>
      <Navbar></Navbar>
      <Outlet></Outlet>
      <Footer></Footer>
      </Container>
    </div>
  );
};

export default Root;