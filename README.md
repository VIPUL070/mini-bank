# 🏦 Banking Dashboard

A modern, responsive banking dashboard application built with vanilla HTML, CSS, and JavaScript. Features a sleek dark theme with navy blue accents and complete banking functionality simulation.

## 🌟 Features

### 🔐 Authentication
- Secure login system with username and PIN validation
- Multiple user accounts support
- Session timeout functionality (5 minutes)
- Auto-logout on timeout

### 💰 Banking Operations
- **Balance Display**: Real-time account balance with timestamp
- **Money Transfer**: Transfer funds between accounts
- **Loan System**: Request and approve loans instantly  
- **Account Closure**: Secure account deletion with confirmation
- **Transaction History**: Complete transaction log with deposit/withdrawal tracking

### 📊 Financial Analytics
- **Money In**: Total deposits summary
- **Money Out**: Total withdrawals summary
- **Transaction Sorting**: Sort transactions by amount (high to low)
- **Real-time Updates**: All statistics update instantly after transactions

### 🎨 UI/UX Features
- **Dark Theme**: Professional black and navy gradient design
- **Responsive Design**: Fully optimized for desktop, tablet, and mobile
- **Smooth Animations**: CSS transitions and hover effects
- **Modern Typography**: Clean, readable font stack
- **Interactive Elements**: Hover states and visual feedback

## 🚀 Demo

### Test Accounts
```
User 1:
Username: Vipul
PIN: 1234

User 2:
Username: Dhruv  
PIN: 5678
```

## 📱 Responsive Breakpoints

- **Desktop**: 1024px and above
- **Tablet**: 768px - 1024px
- **Mobile Landscape**: 481px - 768px
- **Mobile Portrait**: 320px - 480px
- **Small Mobile**: Below 320px

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/banking-dashboard.git
   cd banking-dashboard
   ```

2. **File Structure**
   ```
   banking-dashboard/
   ├── index.html
   ├── css/
   │   └── style.css
   ├── js/
   │   └── script.js
   └── README.md
   ```

## 💻 Usage

### Login Process
1. Enter username and PIN from the test accounts
2. Click the arrow button or press Enter
3. Dashboard will appear with user-specific data

### Transfer Money
1. Enter recipient username
2. Enter transfer amount
3. Click the transfer button
4. Funds will be deducted from sender and added to recipient

### Request Loan
1. Enter desired loan amount
2. Click the loan button
3. Amount will be added to account balance

### Close Account
1. Enter current username and PIN for confirmation
2. Click the close button
3. Returns to login screen

### Additional Features
- **Sort Transactions**: Click the sort button to toggle between chronological and amount-based sorting
- **Auto-logout**: Session automatically expires after 5 minutes of inactivity

## 🎯 Technical Specifications

### Frontend Technologies
- **HTML5**: Semantic markup structure
- **CSS3**: Custom properties, Flexbox, Grid, gradients
- **JavaScript ES6+**: Modern syntax with arrow functions, destructuring

### Key JavaScript Features
- Object-oriented user data structure
- Array manipulation (filter, reduce, forEach)
- Date handling and formatting
- Real-time DOM updates
- Event handling and validation

### CSS Features
- CSS Custom Properties (variables)
- CSS Grid and Flexbox layouts
- Gradient backgrounds and effects
- Responsive media queries
- Smooth transitions and animations


## 📋 Browser Compatibility

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+

## 🔒 Security Features

- PIN-based authentication
- Input validation and sanitization
- Session timeout protection
- Secure account closure confirmation


## 🙏 Acknowledgments

- Inspired by modern banking interfaces
- CSS gradients and animations techniques
- Responsive design best practices
- JavaScript array methods and DOM manipulation

---

⭐ **If you found this project helpful, please give it a star!** ⭐