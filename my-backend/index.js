// const mongoose = require('mongoose');
// const express = require('express');
// const cors = require('cors');
// const jwt = require('jsonwebtoken');
// const bcrypt = require('bcryptjs');
// const nodemailer = require('nodemailer');
// const { body, validationResult } = require('express-validator');
// require('dotenv').config();

// const app = express();

// // 🔐 Configuration
// const SECRET_KEY = process.env.JWT_SECRET || "fallback_secret_123"; 

// // --- MIDDLEWARE ---
// app.use(cors({
//   origin: 'http://localhost:5173',
//   methods: ['GET', 'POST', 'PUT', 'DELETE'], 
//   credentials: true
// }));
// app.use(express.json());

// // --- NODEMAILER SETUP ---
// const transporter = nodemailer.createTransport({
//   service: 'gmail',
//   auth: {
//     user: process.env.EMAIL_USER, 
//     pass: process.env.EMAIL_PASS  
//   }
// });

// // --- AUTH MIDDLEWARE ---
// const auth = (req, res, next) => {
//     const token = req.header('x-auth-token');
//     if (!token) return res.status(401).json({ message: "No token, authorization denied!" });
//     try {
//         const decoded = jwt.verify(token, SECRET_KEY);
//         req.admin = decoded;
//         next(); 
//     } catch (error) {
//         res.status(400).json({ message: "Token is not valid!" });
//     }
// };

// // --- DATABASE CONNECTION ---
// mongoose.connect(process.env.MONGO_URI)
//   .then(() => console.log("✅ MongoDB Connected!"))
//   .catch(err => console.log("❌ DB Connection Error: ", err));

// // --- MODELS ---
// const Register = mongoose.model('Register', new mongoose.Schema({
//     fullName: String, email: String, grade: String, phone: String, date: { type: Date, default: Date.now }
// }));

// const Contact = mongoose.model('Contact', new mongoose.Schema({
//     name: String, email: String, message: String, date: { type: Date, default: Date.now }
// }));

// const Admin = mongoose.model('Admin', new mongoose.Schema({
//     username: { type: String, required: true, unique: true },
//     password: { type: String, required: true }
// }));

// const Blog = mongoose.model('Blog', new mongoose.Schema({
//     title: { type: String, required: true },
//     content: { type: String, required: true },
//     category: String,
//     image: String,
//     author: { type: String, default: "Admin" },
//     date: { type: Date, default: Date.now }
// }));

// // 🆕 New About Model (For dynamic frontend content management)
// const AboutSchema = new mongoose.Schema({
//     mainHeading: String,
//     subHeading: String,
//     description: String,
//     points: [{ title: String, detail: String }],
//     stats: {
//         experience: String,
//         students: String,
//         teachers: String
//     }
// });
// const About = mongoose.model('About', AboutSchema);

// // --- API ROUTES ---

// // 🆕 1. Public About Route (Used by Frontend About.jsx)
// app.get('/api/about', async (req, res) => {
//     try {
//         let aboutData = await About.findOne();
        
//         // Fallback: Agar database khali hai, to yeh default data bhejega taake UI khali na dikhe
//         if (!aboutData) {
//             aboutData = {
//                 mainHeading: "About Al Sayyida Nafeesa Institute",
//                 subHeading: "Nurturing Minds, Building Character, and Strengthening Faith.",
//                 description: "Al Sayyida Nafeesa Institute is a premier educational center dedicated to providing high-quality academic and Islamic education. We believe that true success comes from a balance of modern knowledge and spiritual wisdom.",
//                 points: [
//                     { title: "Academic Excellence", detail: "Authorized curriculum for Grade 1 to Grade 10." },
//                     { title: "Quranic Sciences", detail: "Expert Hifz, Tajweed, and Nazra programs for all ages." },
//                     { title: "Islamic Values", detail: "Focus on Tarbiyah and character building according to Sunnah." },
//                     { title: "Modern Facilities", detail: "Equipped labs for Physics, Chemistry, and Biology." }
//                 ],
//                 stats: {
//                     experience: "10+ Years",
//                     students: "500+",
//                     teachers: "25+"
//                 }
//             };
//         }
//         res.json(aboutData);
//     } catch (err) {
//         res.status(500).json({ message: "Error fetching About data" });
//     }
// });

// // 🆕 2. Protected About Management (For Admin Panel to Update Content)
// app.post('/api/admin/about', auth, async (req, res) => {
//     try {
//         let aboutData = await About.findOne();
//         if (aboutData) {
//             // Agar pehle se data majood hai to usko update krdo
//             aboutData = await About.findByIdAndUpdate(aboutData._id, req.body, { new: true });
//         } else {
//             // Agar database khali hai to naya create krdo
//             aboutData = new About(req.body);
//             await aboutData.save();
//         }
//         res.json({ message: "About section updated successfully!", data: aboutData });
//     } catch (err) {
//         res.status(500).json({ message: "Failed to update About section" });
//     }
// });

// // 3. Admin Login
// app.post('/api/admin/login', async (req, res) => {
//     const { username, password } = req.body;
//     try {
//         const admin = await Admin.findOne({ username });
//         if (!admin) return res.status(404).json({ message: "Admin not found!" });
//         const isMatch = await bcrypt.compare(password, admin.password);
//         if (!isMatch) return res.status(400).json({ message: "Wrong Password!" });
//         const token = jwt.sign({ id: admin._id }, SECRET_KEY, { expiresIn: '1d' });
//         res.json({ token, message: "Login Successful!" });
//     } catch (error) { res.status(500).json({ message: "Server Error" }); }
// });

// // 4. Protected Stats & Management
// app.get('/api/admin/stats', auth, async (req, res) => {
//     const totalStudents = await Register.countDocuments();
//     const totalMessages = await Contact.countDocuments();
//     const totalBlogs = await Blog.countDocuments();
//     res.json({ totalStudents, totalMessages, totalBlogs });
// });

// // Student Search & List
// app.get('/api/admin/students', auth, async (req, res) => {
//     const { grade, search } = req.query;
//     let query = {};
//     if (grade) query.grade = grade;
//     if (search) query.fullName = { $regex: search, $options: 'i' };

//     const students = await Register.find(query).sort({ date: -1 });
//     res.json(students);
// });

// // Delete Student
// app.delete('/api/admin/student/:id', auth, async (req, res) => {
//     try {
//         await Register.findByIdAndDelete(req.params.id);
//         res.json({ message: "Student record removed!" });
//     } catch (err) { res.status(500).json({ message: "Delete failed" }); }
// });

// // 5. Blog Management
// app.post('/api/admin/blogs', auth, async (req, res) => {
//     try {
//         const newBlog = new Blog(req.body);
//         await newBlog.save();
//         res.status(201).json({ message: "Blog posted successfully!" });
//     } catch (err) { res.status(500).json({ message: "Failed to post blog" }); }
// });

// app.get('/api/blogs', async (req, res) => {
//     try {
//         const blogs = await Blog.find().sort({ date: -1 });
//         res.json(blogs);
//     } catch (err) { res.status(500).json({ message: "Error fetching blogs" }); }
// });

// app.delete('/api/admin/blog/:id', auth, async (req, res) => {
//     try {
//         await Blog.findByIdAndDelete(req.params.id);
//         res.json({ message: "Blog deleted!" });
//     } catch (err) { res.status(500).json({ message: "Error deleting blog" }); }
// });

// // 6. Public Registration
// app.post('/api/register', [
//     body('fullName').notEmpty().withMessage('Poora naam likhna zaroori hai'),
//     body('email').isEmail().withMessage('Sahi email address likhein'),
//     body('phone').isLength({ min: 11 }).withMessage('Phone number sahi nahi hai')
// ], async (req, res) => {
//     const errors = validationResult(req);
//     if (!errors.isEmpty()) return res.status(400).json({ message: errors.array()[0].msg });

//     try {
//         const newStudent = new Register(req.body);
//         await newStudent.save();

//         // Notification Email
//         try {
//             await transporter.sendMail({
//                 from: process.env.EMAIL_USER,
//                 to: process.env.EMAIL_USER, 
//                 subject: 'New Registration! 🎓',
//                 html: `<h3>New Admission Request</h3>
//                        <p><b>Name:</b> ${newStudent.fullName}</p>
//                        <p><b>Grade:</b> ${newStudent.grade}</p>
//                        <p><b>Phone:</b> ${newStudent.phone}</p>`
//             });
//         } catch (mErr) { console.log("Mail skipped"); }

//         res.status(201).json({ message: "Registration Successful!" });
//     } catch (error) { res.status(500).json({ message: "Database Error" }); }
// });

// // 7. Messages Management
// app.get('/api/admin/messages', auth, async (req, res) => {
//     const messages = await Contact.find().sort({ date: -1 });
//     res.json(messages);
// });

// app.delete('/api/admin/message/:id', auth, async (req, res) => {
//     await Contact.findByIdAndDelete(req.params.id);
//     res.json({ message: "Message deleted!" });
// });

// app.post('/api/contact', async (req, res) => {
//     try {
//         const newContact = new Contact(req.body);
//         await newContact.save();
//         res.status(201).json({ message: "Message Sent!" });
//     } catch (error) { res.status(500).json({ message: "Error" }); }
// });

// // --- SERVER INITIALIZATION ---
// // Duplicate "const PORT" statement clean kar di gayi hai
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => {
//     console.log(`🚀 Server is running on port ${PORT}`);
// });



const mongoose = require('mongoose');
const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const nodemailer = require('nodemailer');
const { body, validationResult } = require('express-validator');
require('dotenv').config();

const app = express();

// 🔐 Configuration
const SECRET_KEY = process.env.JWT_SECRET || "fallback_secret_123"; 

// --- MIDDLEWARE ---
app.use(cors({
  origin: ['http://localhost:5173', 'https://vercel.app'],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));

app.use(express.json());

// --- NODEMAILER SETUP ---
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER, 
    pass: process.env.EMAIL_PASS  
  }
});

// --- AUTH MIDDLEWARE ---
const auth = (req, res, next) => {
    const token = req.header('x-auth-token');
    if (!token) return res.status(401).json({ message: "No token, authorization denied!" });
    try {
        const decoded = jwt.verify(token, SECRET_KEY);
        req.admin = decoded;
        next(); 
    } catch (error) {
        res.status(400).json({ message: "Token is not valid!" });
    }
};

// --- DATABASE CONNECTION ---

if (process.env.MONGO_URI) {
  mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("✅ MongoDB Connected!"))
    .catch(err => console.log("❌ DB Connection Error: ", err));
}


// --- MODELS ---
const Register = mongoose.model('Register', new mongoose.Schema({
    fullName: String, email: String, grade: String, phone: String, date: { type: Date, default: Date.now }
}));

const Contact = mongoose.model('Contact', new mongoose.Schema({
    name: String, email: String, message: String, date: { type: Date, default: Date.now }
}));

const Admin = mongoose.model('Admin', new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true }
}));

const Blog = mongoose.model('Blog', new mongoose.Schema({
    title: { type: String, required: true },
    content: { type: String, required: true },
    category: String,
    image: String,
    author: { type: String, default: "Admin" },
    date: { type: Date, default: Date.now }
}));

// Added FAQ Schema & Model Definition
const FAQ = mongoose.model('FAQ', new mongoose.Schema({
    question: { type: String, required: true },
    answer: { type: String, required: true }
}));

const AboutSchema = new mongoose.Schema({
    mainHeading: String,
    subHeading: String,
    description: String,
    points: [{ title: String, detail: String }],
    stats: {
        experience: String,
        students: String,
        teachers: String
    }
});
const About = mongoose.model('About', AboutSchema);

const InspirationSchema = new mongoose.Schema({
    titleTag: String,
    mainHeading: String,
    subHeading: String,
    introText: String,
    knowledgeSection: { title: String, detail: String },
    devotionSection: { title: String, detail: String },
    quoteSection: { text: String, reference: String, note: String },
    virtues: [String],
    legacy: { title: String, detail: String }
});
const Inspiration = mongoose.model('Inspiration', InspirationSchema);

const BannerSchema = new mongoose.Schema({
    tagline: String,
    mainHeadingFirstLine: String,
    mainHeadingSecondLine: String,
    description: String,
    statsCount: String,
    features: [{ icon: String, title: String, desc: String }]
});
const Banner = mongoose.model('Banner', BannerSchema);

const HeroSchema = new mongoose.Schema({
    tagline: String,
    headingLine1: String,
    headingLine2: String,
    description: String,
    quoteText: String,
    quoteAuthor: String
});
const Hero = mongoose.model('Hero', HeroSchema);


// --- API ROUTES ---

// 1. Admin Login
app.post('/api/admin/login', async (req, res) => {
    const { username, password } = req.body;
    try {
        const admin = await Admin.findOne({ username });
        if (!admin) return res.status(404).json({ message: "Admin not found!" });
        const isMatch = await bcrypt.compare(password, admin.password);
        if (!isMatch) return res.status(400).json({ message: "Wrong Password!" });
        const token = jwt.sign({ id: admin._id }, SECRET_KEY, { expiresIn: '1d' });
        res.json({ token, message: "Login Successful!" });
    } catch (error) { res.status(500).json({ message: "Server Error" }); }
});

// 2. Protected Dashboard Stats
app.get('/api/admin/stats', auth, async (req, res) => {
    try {
        const totalStudents = await Register.countDocuments();
        const totalMessages = await Contact.countDocuments();
        const totalBlogs = await Blog.countDocuments();
        const totalFAQs = await FAQ.countDocuments(); // Extended dashboard stats to track FAQs safely
        res.json({ totalStudents, totalMessages, totalBlogs, totalFAQs });
    } catch (err) {
        res.status(500).json({ message: "Metrics generate karne me error" });
    }
});

// 3. Student Search & List Directory
app.get('/api/admin/students', auth, async (req, res) => {
    try {
        const { grade, search } = req.query;
        let query = {};
        if (grade && grade !== "All") query.grade = grade;
        if (search) query.fullName = { $regex: search, $options: 'i' };

        const students = await Register.find(query).sort({ date: -1 });
        res.json(students);
    } catch (err) {
        res.status(500).json({ message: "Students directory fetch nahi ho saki" });
    }
});

// 4. Delete Student Record by ID
app.delete('/api/admin/student/:id', auth, async (req, res) => {
    try {
        const student = await Register.findById(req.params.id);
        if (!student) {
            return res.status(404).json({ message: "Student record nahi mila" });
        }
        await student.deleteOne();
        res.json({ message: "Student record removed successfully!" });
    } catch (err) { 
        res.status(500).json({ message: "Student clear karne me masla hua" }); 
    }
});

// 5. GET All Received Messages (Inbox)
app.get('/api/admin/messages', auth, async (req, res) => {
    try {
        const messages = await Contact.find().sort({ date: -1 });
        res.json(messages);
    } catch (err) {
        res.status(500).json({ message: "Messages list pull karne me error" });
    }
});

// 6. DELETE Message Entry by ID
app.delete('/api/admin/message/:id', auth, async (req, res) => {
    try {
        const msg = await Contact.findById(req.params.id);
        if (!msg) {
            return res.status(404).json({ message: "Message pehle se majood nahi hai" });
        }
        await msg.deleteOne();
        res.json({ message: "Message successfully deleted from inbox!" });
    } catch (err) {
        res.status(500).json({ message: "Message drop karne me error aya" });
    }
});

// 7. Blog Management Routes
app.post('/api/admin/blogs', auth, async (req, res) => {
    try {
        const newBlog = new Blog(req.body);
        await newBlog.save();
        res.status(201).json({ message: "Blog posted successfully!" });
    } catch (err) { res.status(500).json({ message: "Failed to post blog" }); }
});

app.get('/api/blogs', async (req, res) => {
    try {
        const blogs = await Blog.find().sort({ date: -1 });
        res.json(blogs);
    } catch (err) { res.status(500).json({ message: "Error fetching blogs" }); }
});

app.delete('/api/admin/blog/:id', auth, async (req, res) => {
    try {
        await Blog.findByIdAndDelete(req.params.id);
        res.json({ message: "Blog deleted!" });
    } catch (err) { res.status(500).json({ message: "Error deleting blog" }); }
});

app.get('/api/blogs/:id', async (req, res) => {
    try {
        const singleBlog = await Blog.findById(req.params.id);
        if (!singleBlog) {
            return res.status(404).json({ message: "Afsos, yeh blog nahi mil saka!" });
        }
        res.json(singleBlog);
    } catch (err) {
        res.status(500).json({ message: "Server error while fetching the blog detail" });
    }
});

// --- NEW FAQ MANAGEMENT API ENDPOINTS ---
app.get('/api/faqs', async (req, res) => {
    try {
        const faqs = await FAQ.find();
        res.json(faqs);
    } catch (err) { 
        res.status(500).json({ message: "Server error while fetching FAQs dashboard" }); 
    }
});

app.post('/api/admin/faqs', auth, async (req, res) => {
    try {
        const { question, answer } = req.body;
        if (!question || !answer) {
            return res.status(400).json({ message: "Sawal aur Jawab dono fields likhna zaroori hain" });
        }
        const newFaq = new FAQ({ question, answer });
        await newFaq.save();
        res.status(201).json({ message: "FAQ added successfully!", newFaq });
    } catch (err) { 
        res.status(500).json({ message: "Failed to insert new FAQ record" }); 
    }
});

app.delete('/api/admin/faq/:id', auth, async (req, res) => {
    try {
        await FAQ.findByIdAndDelete(req.params.id);
        res.json({ message: "FAQ record removed successfully!" });
    } catch (err) { 
        res.status(500).json({ message: "Error deleting the specified FAQ entry" }); 
    }
});

// 8. Public About Content Section
app.get('/api/about', async (req, res) => {
    try {
        let aboutData = await About.findOne();
        if (!aboutData) {
            aboutData = {
                mainHeading: "About Al Sayyida Nafeesa Institute",
                subHeading: "Nurturing Minds, Building Character, and Strengthening Faith.",
                description: "Al Sayyida Nafeesa Institute is a premier educational center dedicated to providing high-quality academic and Islamic education.",
                points: [
                    { title: "Academic Excellence", detail: "Authorized curriculum for Grade 1 to Grade 10." },
                    { title: "Quranic Sciences", detail: "Expert Hifz, Tajweed, and Nazra programs for all ages." }
                ],
                stats: { experience: "10+ Years", students: "500+", teachers: "25+" }
            };
        }
        res.json(aboutData);
    } catch (err) { res.status(500).json({ message: "Error fetching About data" }); }
});

app.post('/api/admin/about', auth, async (req, res) => {
    try {
        let aboutData = await About.findOne();
        if (aboutData) {
            aboutData = await About.findByIdAndUpdate(aboutData._id, req.body, { new: true });
        } else {
            aboutData = new About(req.body);
            await aboutData.save();
        }
        res.json({ message: "About section updated successfully!", data: aboutData });
    } catch (err) { res.status(500).json({ message: "Failed to update About section" }); }
});

// 9. Inspiration Section Management
app.get('/api/inspiration', async (req, res) => {
    try {
        let data = await Inspiration.findOne();
        if (!data) {
            data = {
                titleTag: "Our Inspiration",
                mainHeading: "Sayyida Nafīsa al-Ṭāhira",
                subHeading: '"Syeda Nafisa the Pure"',
                introText: "Born in Makkah al-Mukarramah and resting today in Cairo, Egypt...",
                knowledgeSection: { title: "Early Life & Knowledge", detail: "A woman of extraordinary intellect..." },
                devotionSection: { title: "Legendary Devotion", detail: "Her spiritual discipline was unparalleled..." },
                quoteSection: { text: "“For them will be the Home of Peace...”", reference: "— Sūrat al-Anʿām, 6:127", note: "(Final words)" },
                virtues: ['Memorized Qur’an at age five.', 'Teacher to Imam al-Shāfiʿī.'],
                legacy: { title: "The Cairo Legacy", detail: "Her shrine in Cairo remains a global center..." }
            };
        }
        res.json(data);
    } catch (err) { res.status(500).json({ message: "Server error fetching inspiration data" }); }
});

app.post('/api/admin/inspiration', auth, async (req, res) => {
    try {
        let data = await Inspiration.findOne();
        if (data) {
            data = await Inspiration.findByIdAndUpdate(data._id, req.body, { new: true });
        } else {
            data = new Inspiration(req.body);
            await data.save();
        }
        res.json({ message: "Inspiration content updated successfully!", data });
    } catch (err) { res.status(500).json({ message: "Failed to update inspiration details" }); }
});

// 10. Banner Management Endpoints
app.get('/api/banner', async (req, res) => {
    try {
        let bannerData = await Banner.findOne();
        if (!bannerData) {
            bannerData = {
                tagline: "Admissions Open 2026",
                mainHeadingFirstLine: "Nurturing Knowledge",
                mainHeadingSecondLine: "with Faith & Excellence",
                description: "Authorized curriculum from Grade 1 to 10 combined with authentic Islamic teachings.",
                statsCount: "1,200+",
                features: [{ icon: "📖", title: "Islamic Education", desc: "Nazra, Tajweed & Hifz" }]
            };
        }
        res.json(bannerData);
    } catch (err) { res.status(500).json({ message: "Server error fetching banner details" }); }
});

app.post('/api/admin/banner', auth, async (req, res) => {
    try {
        let data = await Banner.findOne();
        if (data) {
            data = await Banner.findByIdAndUpdate(data._id, req.body, { new: true });
        } else {
            data = new Banner(req.body);
            await data.save();
        }
        res.json({ message: "Banner section updated successfully!", data });
    } catch (err) { res.status(500).json({ message: "Failed to update banner data" }); }
});

// 11. Hero Component Management
app.get('/api/hero', async (req, res) => {
    try {
        let data = await Hero.findOne();
        if (!data) {
            data = {
                tagline: "Est. 2015 | Admissions Open",
                headingLine1: "Illuminate Your",
                headingLine2: "Future With Faith",
                description: "Combining authorized Grade 1-10 curriculum with authentic Islamic tarbiyah.",
                quoteText: '"Seeking knowledge is an obligation upon every Muslim."',
                quoteAuthor: "Al-Hadith"
            };
        }
        res.json(data);
    } catch (err) { res.status(500).json({ message: "Server error fetching main hero content" }); }
});

app.post('/api/admin/hero', auth, async (req, res) => {
    try {
        let data = await Hero.findOne();
        if (data) {
            data = await Hero.findByIdAndUpdate(data._id, req.body, { new: true });
        } else {
            data = new Hero(req.body);
            await data.save();
        }
        res.json({ message: "Hero content updated successfully!", data });
    } catch (err) { res.status(500).json({ message: "Failed to update hero details" }); }
});

// 12. Public Form Submissions
app.post('/api/register', [
    body('fullName').notEmpty().withMessage('Poora naam likhna zaroori hai'),
    body('email').isEmail().withMessage('Sahi email address likhein'),
    body('phone').isLength({ min: 7 }).withMessage('Phone number sahi nahi hai') // Fixed range length validation to support global '+92' prefix inputs cleanly
], async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ message: errors.array()[0].msg });

    try {
        const newStudent = new Register(req.body);
        await newStudent.save();

        try {
            await transporter.sendMail({
                from: process.env.EMAIL_USER,
                to: process.env.EMAIL_USER, 
                subject: 'New Registration! 🎓',
                html: `<h3>New Admission Request</h3>
                       <p><b>Name:</b> ${newStudent.fullName}</p>
                       <p><b>Grade:</b> ${newStudent.grade}</p>
                       <p><b>Phone:</b> ${newStudent.phone}</p>`
            });
        } catch (mErr) { console.log("Mail skipped"); }

        res.status(201).json({ message: "Registration Successful!" });
    } catch (error) { res.status(500).json({ message: "Database Error" }); }
});

app.post('/api/contact', async (req, res) => {
    try {
        const newContact = new Contact(req.body);
        await newContact.save();
        res.status(201).json({ message: "Message Sent!" });
    } catch (error) { res.status(500).json({ message: "Error saving contact submission" }); }
});
app.get('/', (req, res) => {
  res.send('Al-Quran Backend is Live!');
});




// --- SERVER INITIALIZATION ---
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server is running smoothly on port ${PORT}`);
});
module.exports = app;