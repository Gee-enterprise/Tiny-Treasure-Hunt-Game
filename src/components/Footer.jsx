import React from 'react'

const Footer = () => {
  return (
    <div>
           <section class="row bg-warning p-3">
            {/* <!-- child 1  --> */}
            <div class="col-md-4">
                <h2 class="text-center text-white">About us</h2>
                <p class="text-white">Here at Tiny Treasures we offer very quality products at a very friendly price.
                    We have a 24hour customer services and do countrywide delivery at a fair price.</p>
            </div>
            {/* <!-- child 2  --> */}
            <div class="col-md-4">
                <h2 class="text-center text-white">Contact Us</h2>
                <form action="">
                    <input type="email" placeholder="enter your email" class="form-control"/><br/><br/>
                    <textarea name="" id="" class="form-control" placeholder="leave a comment"></textarea> <br/><br/>
                    <input type="submit" value="Send message" class="btn btn-outline-danger"/>
                </form>
            </div>
            {/* <!-- child 3  --> */}
            <div class="col-md-4">
                <h2 class="text-center text-white">Stay connected</h2>
                <a href="https://facebook.com">
                    <img src="images/fb.png" alt="facebook"/>
                </a>
                <a href="https://instagram.com">
                    <img src="images/in.png" alt="instagram"/>
                </a>
                <a href="https://x.com">
                    <img src="images/x.png" alt="x"/>
                </a>
                <p class="text-white">Follow us on social media for the latest updates and offers!
                </p>
            </div>
        </section>
    </div>
  )
}

export default Footer