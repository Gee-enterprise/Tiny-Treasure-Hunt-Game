import React from 'react'

const Carousel = () => {
  return (
     <section class="row">
            <div class="col-md-12">
                {/* <!-- a division containing carousel comtent -->  */}
                <div class="carousel slide" id="mycarousel" data-bs-ride="carousel">
                    {/* <!-- division containing images  -->  */}
                    <div class="carousel-inner">
                       
                        {/* <!-- div with image 1  -->  */}
                        <div class="carousel-item active">
                            <img src="images/image5.png" alt="slide 1" width={1300} height={600}/>
                        </div>
                        {/* <!-- div with image 2  -->  */}
                        <div class="carousel-item">
                            <img src="images/image1.webp" alt="slide 2" width={1300} height={600}/>
                        </div>
                        {/* <!-- div with image 3  -->  */}
                        <div class="carousel-item">
                            <img src="images/image2.webp" alt="slide 3" width={1300} height={600}/>
                        </div>
                        {/* <!-- div with image 4  -->  */}
                        <div class="carousel-item">
                            <img src="images/image3.webp" alt="slide 4" width={1300} height={600}/>
                        </div>
                        {/* <!-- previous control  -->  */}
                        <a href="#mycarousel" class="carousel-control-prev" data-bs-slide="prev">
                            <span class="carousel-control-prev-icon bg-danger"></span>
                            
                        </a>
                        {/* <!-- next control  -->  */}
                        <a href="#mycarousel" class="carousel-control-next" data-bs-slide="next">
                            <span class="carousel-control-next-icon bg-danger"></span>
                        </a>
                    </div>
                </div>
                </div>
                
        </section>
  )
}

export default Carousel