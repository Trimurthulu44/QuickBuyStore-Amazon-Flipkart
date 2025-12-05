const categories = [
    { name: "Mobiles", image: "https://images.samsung.com/is/image/samsung/assets/us/explore/mobile/buying-guide/08292023/ExploreAllModels_MO_WithoutCopyV2.8.29.23.jpg?$720_N_JPG$" },
    { name: "Laptops", image: "https://img.freepik.com/premium-photo/modern-digital-laptop-white-background-3d-rendering_1046390-49223.jpg" },
    { name: "Headphones", image: "https://img.freepik.com/premium-photo/highquality-headphones-white-background-headphone-product-photo_940723-506.jpg" },
    { name: "Televisions", image: "https://media.ldlc.com/r1600/ld/products/00/06/07/37/LD0006073741_0006073803.jpg" },
    { name: "Cameras", image: "https://backend.orbitvu.com/sites/default/files/image/best-camera-product-photography-cover.webp" },
    { name: "Shoes", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80" },
    { name: "Watches", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80" },
    { name: "Speakers", image: "https://d287ku8w5owj51.cloudfront.net/images/products/hero/creative-t15-wireless/hero-creative-t15-wireless.jpg" },
    { name: "Tablets", image: "https://i.ebayimg.com/images/g/TBEAAOSwr4xlsLlU/s-l1600.jpg" },
    { name: "Gaming Consoles", image: "https://www.seagate.com/content/dam/seagate/assets/promos/tw-gaming-sov/_shared/images/row9-product02.png" },
    { name: "Printers", image: "https://img.freepik.com/premium-photo/3d-render-printer-isolated-white_1089607-750.jpg" },
    { name: "Projectors", image: "https://img.freepik.com/premium-photo/projector-table_755184-704.jpg" },
    { name: "Home Appliances", image: "https://howtodispose.com/wp-content/uploads/2024/01/how-to-dispose-of-old-appliances.png" },
    { name: "Smart Home Devices", image: "https://tse4.mm.bing.net/th/id/OIP.HoZwTDAquyJaYAH5E-6PHQHaHa?cb=ucfimg2&ucfimg=1&w=1600&h=1600&rs=1&pid=ImgDetMain&o=7&rm=3" },
    { name: "Fitness Bands", image: "https://kmartau.mo.cloudinary.net/90c96819-ec55-4af5-ac42-adb23361f9ff.jpg?tx=w_1200" },
    { name: "Books", image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=600&q=80" },
    { name: "Backpacks", image: "https://media.karousell.com/media/photos/products/2019/11/30/mini_black_backpack_1575127599_1ccf5f66.jpg" },
    { name: "Sunglasses", image: "https://i.pinimg.com/originals/7a/cf/9d/7acf9dc3d49b007c4d4887126c7c4178.png" },
    { name: "Jewellery", image: "https://i.etsystatic.com/11632845/r/il/d5c6f5/2334895573/il_600x600.2334895573_r595.jpg" },
    { name: "Toys", image: "https://media.istockphoto.com/id/687165852/photo/toys.jpg?b=1&s=170667a&w=0&k=20&c=aECJBVRGL3jNtrbiHOTMq1-5rSv3xeNUpZywEZYwvX4=" },
    { name: "Furniture", image: "https://tse1.mm.bing.net/th/id/OIP.eh5_VShejXlPowCONPTC_AHaHa?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3" },
    { name: "Kitchenware", image: "https://tse2.mm.bing.net/th/id/OIP.qY2KBRzI9W-oy-wh1LtuyAHaHa?cb=ucfimg2&ucfimg=1&w=600&h=600&rs=1&pid=ImgDetMain&o=7&rm=3" },
    { name: "Stationery", image: "https://tse2.mm.bing.net/th/id/OIP.caKu450oG7WmULkT_RfTeQHaHa?cb=ucfimg2&ucfimg=1&w=1080&h=1080&rs=1&pid=ImgDetMain&o=7&rm=3" },
    { name: "Bags", image: "https://tse4.mm.bing.net/th/id/OIP.t0pdFWHuKNWIcZSufGkX8gHaEJ?cb=ucfimg2&ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3" }
];

function displayCategories(list) {
    const container = document.getElementById('categoryList');
    container.innerHTML = '';
    list.forEach(cat => {
        const card = document.createElement('div');
        card.className = 'category-card';
        card.innerHTML = `
      <img src="${cat.image}" alt="${cat.name}">
      <h3>${cat.name}</h3>
      <div class="buttons">
        <button class="amazon-btn" onclick="window.open('https://www.amazon.in/s?k=${encodeURIComponent(cat.name)}','_blank')">Amazon</button>
        <button class="flipkart-btn" onclick="window.open('https://www.flipkart.com/search?q=${encodeURIComponent(cat.name)}','_blank')">Flipkart</button>
      </div>
    `;
        container.appendChild(card);
    });
}

function searchCategories() {
    const query = document.getElementById('searchBox').value.toLowerCase();
    const filtered = categories.filter(c => c.name.toLowerCase().includes(query));
    displayCategories(filtered.length ? filtered : categories);
}

window.onload = () => displayCategories(categories);