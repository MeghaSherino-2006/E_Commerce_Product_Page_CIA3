$(document).ready(function() {
  console.log('jQuery loaded:', !!$); // Debug: Check if jQuery is loaded
  console.log('Bootstrap loaded:', !!bootstrap); // Debug: Check if Bootstrap is loaded

  let cartCount = 0;

  // Similar products with multiple images
  const similarProducts = [
    { id: 1, title: "Wireless Earbuds", price: "$59.99", images: ["ears buds.jpg", "earbuds2.jpg"] },
    { id: 2, title: "Gaming Headset", price: "$79.99", images: ["gaming.jpg", "gaming2.jpg"] },
    { id: 3, title: "Bluetooth Speaker", price: "$49.99", images: ["bluetooth.jpg", "bluetooth2.jpg"] },
    { id: 4, title: "Noise Cancelling Headphones", price: "$129.99", images: ["non cancelling.jpg", "non cancelling2.jpg"] }
  ];

  console.log('Similar products:', similarProducts); // Debug: Check array

  // Render similar products
  similarProducts.forEach(p => {
    const carouselId = `carousel-${p.id}`;
    let indicators = '';
    let innerItems = '';

    p.images.forEach((img, index) => {
      indicators += `<button type="button" data-bs-target="#${carouselId}" data-bs-slide-to="${index}" ${index === 0 ? 'class="active" aria-current="true"' : ''}></button>`;
      innerItems += `<div class="carousel-item ${index === 0 ? 'active' : ''}">
                       <img src="${img}" class="d-block w-100" alt="${p.title} image ${index + 1}">
                     </div>`;
    });

    $('#similar-products').append(`
      <div class="col">
        <div class="card h-100 shadow-sm product-card">
          <div id="${carouselId}" class="carousel slide card-carousel" data-bs-ride="carousel">
            <div class="carousel-indicators">${indicators}</div>
            <div class="carousel-inner">${innerItems}</div>
            <button class="carousel-control-prev" type="button" data-bs-target="#${carouselId}" data-bs-slide="prev">
              <span class="carousel-control-prev-icon"></span>
            </button>
            <button class="carousel-control-next" type="button" data-bs-target="#${carouselId}" data-bs-slide="next">
              <span class="carousel-control-next-icon"></span>
            </button>
          </div>
          <div class="card-body text-center">
            <h5 class="card-title">${p.title}</h5>
            <p class="text-success">${p.price}</p>
            <button class="btn btn-primary add-to-cart-btn" data-id="${p.id}">Add to Cart</button>
          </div>
        </div>
      </div>
    `);
  });

  // Add to cart functionality
  $(document).on('click', '.add-to-cart-btn', function() {
    cartCount++;
    $('#cart-count').text(cartCount);
    const toast = new bootstrap.Toast($('#cart-toast'));
    toast.show();
    console.log('Cart count updated:', cartCount); // Debug: Check cart count
  });

  // Auto-slide top carousel
  var headphoneCarousel = document.querySelector('#headphoneCarousel');
  if (headphoneCarousel) {
    new bootstrap.Carousel(headphoneCarousel, {
      interval: 2000,
      ride: 'carousel'
    });
    console.log('Main carousel initialized'); // Debug: Check main carousel
  }

  // Auto-slide similar product carousels
  $('.card-carousel').each(function() {
    new bootstrap.Carousel(this, {
      interval: 3000,
      ride: 'carousel'
    });
    console.log('Similar product carousel initialized:', this.id); // Debug: Check similar product carousels
  });
});