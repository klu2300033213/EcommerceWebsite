package com.klu.ecommerce;

import com.klu.ecommerce.entity.Role;
import com.klu.ecommerce.entity.User;
import com.klu.ecommerce.repository.ProductRepository;
import com.klu.ecommerce.repository.UserRepository;
import com.klu.ecommerce.service.ProductService;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final ProductRepository productRepository;
    private final ProductService productService;
    private final PasswordEncoder passwordEncoder;

    public DataSeeder(UserRepository userRepository, ProductRepository productRepository,
                      ProductService productService, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.productRepository = productRepository;
        this.productService = productService;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        seedUsers();
        if (productRepository.count() == 0) {
            seedProducts();
        }
    }

    private void seedUsers() {
        if (!userRepository.existsByUsername("admin")) {
            User admin = new User("admin", "admin@nextecom.com",
                    passwordEncoder.encode("admin123"), Role.ADMIN);
            admin.setFirstName("Admin");
            admin.setLastName("User");
            userRepository.save(admin);
        }
        if (!userRepository.existsByUsername("demo")) {
            User demo = new User("demo", "demo@nextecom.com",
                    passwordEncoder.encode("demo123"), Role.USER);
            demo.setFirstName("Demo");
            demo.setLastName("User");
            userRepository.save(demo);
        }
    }

    private void seedProducts() {
        // Laptops
        productService.createProductWithUrl("MacBook Pro 14\" M3", "Apple M3 chip with 11-core CPU and 14-core GPU. 16GB unified memory, 512GB SSD. Liquid Retina XDR display. Up to 18 hours battery.", "laptops", "Apple", 149999, 179999, 15, true, "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600");
        productService.createProductWithUrl("Dell XPS 15 OLED", "Intel Core i9-13900H, 32GB DDR5, 1TB NVMe SSD. 15.6\" 3.5K OLED touchscreen, NVIDIA RTX 4070. Premium build quality.", "laptops", "Dell", 189999, 219999, 8, true, "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=600");
        productService.createProductWithUrl("ASUS ROG Zephyrus G14", "AMD Ryzen 9 7940HS, NVIDIA RTX 4060, 16GB LPDDR5, 1TB SSD. 14\" 2560x1600 165Hz display. Gaming powerhouse.", "laptops", "ASUS", 124999, 149999, 20, false, "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600");
        productService.createProductWithUrl("HP Spectre x360 16", "Intel Core i7-1355U, Intel Iris Xe, 16GB LPDDR4x, 512GB SSD. 16\" 3K+ OLED 2-in-1 convertible. Stunning design.", "laptops", "HP", 99999, 119999, 12, false, "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600");
        productService.createProductWithUrl("Lenovo ThinkPad X1 Carbon Gen 11", "Intel vPro Core i7, 16GB RAM, 512GB SSD. 14\" IPS display, military-grade durability. Business powerhouse.", "laptops", "Lenovo", 139999, 159999, 10, false, "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=600");

        // Mobiles
        productService.createProductWithUrl("iPhone 15 Pro Max", "A17 Pro chip with 6-core GPU. 256GB storage, 6.7\" Super Retina XDR ProMotion. Titanium design. 48MP camera system.", "mobiles", "Apple", 159999, 179999, 30, true, "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600");
        productService.createProductWithUrl("Samsung Galaxy S24 Ultra", "Snapdragon 8 Gen 3, 12GB RAM, 256GB. 6.8\" Dynamic AMOLED 2X, S Pen included, 200MP quad camera.", "mobiles", "Samsung", 124999, 139999, 25, true, "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600");
        productService.createProductWithUrl("OnePlus 12", "Snapdragon 8 Gen 3, 12GB RAM, 256GB UFS 4.0. 6.82\" LTPO AMOLED 120Hz. 50W wireless charging. Hasselblad camera.", "mobiles", "OnePlus", 64999, 74999, 40, false, "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=600");
        productService.createProductWithUrl("Google Pixel 8 Pro", "Google Tensor G3 chip, 12GB RAM, 128GB. 6.7\" LTPO OLED, 120Hz. Best-in-class AI photography, 7 years of updates.", "mobiles", "Google", 106999, 119999, 18, false, "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600");
        productService.createProductWithUrl("Xiaomi 14 Ultra", "Snapdragon 8 Gen 3, 16GB RAM, 512GB. Leica professional optics, 5000mAh, 90W wired. Photography beast.", "mobiles", "Xiaomi", 99999, 114999, 22, true, "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=600");

        // Computers
        productService.createProductWithUrl("Apple Mac Studio M2 Ultra", "M2 Ultra chip, 64GB unified memory, 1TB SSD. Thunderbolt 4, Wi-Fi 6E. Compact powerhouse for professionals.", "computers", "Apple", 399999, 459999, 5, true, "https://images.unsplash.com/photo-1547082299-de196ea013d6?w=600");
        productService.createProductWithUrl("Alienware Aurora R16", "Intel Core i9-14900KF, 64GB DDR5, 2TB NVMe + 2TB HDD. NVIDIA RTX 4090. Ultimate gaming desktop.", "computers", "Dell", 349999, 399999, 7, true, "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=600");
        productService.createProductWithUrl("ASUS ROG Strix Desktop", "AMD Ryzen 9 7950X, 32GB DDR5, 1TB Gen4 NVMe. RTX 4080, 360mm liquid cooling. RGB illuminated chassis.", "computers", "ASUS", 249999, 299999, 10, false, "https://images.unsplash.com/photo-1593640408182-31c228421f4e?w=600");
        productService.createProductWithUrl("HP OMEN 45L Gaming Tower", "Intel i7-13700K, 32GB DDR5, 1TB SSD + 2TB HDD. RTX 4070 Ti, 360mm AIO liquid cooling. Tempered glass side.", "computers", "HP", 199999, 229999, 9, false, "https://images.unsplash.com/photo-1625916559005-1d3d9f8ab52c?w=600");
        productService.createProductWithUrl("Custom PC Builder Elite", "AMD Ryzen 7 7700X, 16GB DDR5, 500GB Gen4 NVMe. RX 7800 XT, Fractal Design case, 850W Gold PSU.", "computers", "Custom", 89999, 109999, 15, false, "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600");

        // Pendrives & Storage
        productService.createProductWithUrl("Samsung T7 Shield 2TB", "USB 3.2 Gen 2 portable SSD. 1050 MB/s read, 1000 MB/s write. IP65 shock & water resistant. Compact design.", "pendrives", "Samsung", 14999, 18999, 50, true, "https://images.unsplash.com/photo-1618410320928-25228d811631?w=600");
        productService.createProductWithUrl("SanDisk Extreme Pro 256GB", "USB 3.2 Gen 2 flash drive. Up to 420 MB/s read. Password protection, durable aluminum body.", "pendrives", "SanDisk", 3999, 5499, 100, false, "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600");
        productService.createProductWithUrl("WD My Passport 4TB", "USB 3.0 portable hard drive. Password protection with 256-bit hardware encryption. Time Machine compatible.", "pendrives", "Western Digital", 7499, 9999, 60, false, "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=600");
        productService.createProductWithUrl("Kingston DataTraveler 512GB", "USB 3.2 Gen 1 Type-A. Stylish slider cap design, plug-and-play. Ideal for large file transfers.", "pendrives", "Kingston", 2999, 3999, 80, false, "https://images.unsplash.com/photo-1553406830-ef2513450d76?w=600");
        productService.createProductWithUrl("Seagate One Touch Hub 8TB", "USB 3.0 desktop hub with 3 USB ports. 8TB capacity, includes cloud backup service.", "pendrives", "Seagate", 12999, 15999, 35, false, "https://images.unsplash.com/photo-1562408590-e32931084e23?w=600");
    }
}
