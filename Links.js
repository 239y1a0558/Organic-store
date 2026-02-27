function Approutes(){
    return(
        <>
        <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/landing" element={<Landing />} /> {/* Landing page route */}
      </Routes>
    </BrowserRouter>
    </>
    );
}
export default Approutes;