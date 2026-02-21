# Tarabalam Calculator (తారాబలం కాలిక్యులేటర్)

A modern, mobile-friendly Progressive Web App (PWA) to calculate Tarabalam based on birth stars and day stars. The application is in Telugu language.

## Features

✨ **Modern Design**: Clean and intuitive user interface with responsive design  
🌏 **Telugu Language**: Complete Telugu language support  
📱 **Mobile Friendly**: Fully responsive and works on all devices  
🔄 **Progressive Web App**: Installable on devices and works offline  
👥 **Multiple People**: Add and calculate tarabalam for multiple people at once  
⭐ **Accurate Calculations**: Based on traditional Tarabalam matrix  

## How to Use

1. **Select Day Star** (రోజు నక్షత్రం ఎంచుకోండి): Choose the star of the day from the dropdown menu

2. **Add People** (వ్యక్తులను జోడించు):
   - Click "+ వ్యక్తిని జోడించు" button
   - Select their birth star (జన్మ నక్షత్రం) from the dropdown
   - Repeat to add more people

3. **Calculate** (తారాబలం లెక్కించండి): Click "తారాబలం లెక్కించండి" button to see the results

4. **View Results** (తారాబలం ఫలితాలు): Results show for each person:
   - Day Star (రోజు నక్షత్రం)
   - Tarabalam Number (తారాబలం సంఖ్య) (1-9)
   - Planet (గ్రహం)
   - Name (పేరు) (జన్మ, సంపత, etc.)
   - Result (ఫలితం) (మంచిది, చెడ్డది, చాలా మంచిది, etc.)

## Installation

### Running Locally

1. Open `index.html` in a modern web browser
2. No build process or dependencies required
3. For best results, use a local web server:

   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Using Node.js http-server
   npx http-server
   ```

4. Visit `http://localhost:8000` in your browser

### Installing as PWA

1. Open the app in a modern browser (Chrome, Edge, Safari, etc.)
2. Look for the install prompt in the address bar
3. Click "Install" to add to your home screen
4. The app will work offline after installation

## Files Structure

```
tarabalam/
├── index.html          # Main HTML file
├── styles.css          # Styling and responsive design
├── script.js           # Tarabalam calculation logic
├── manifest.json       # PWA manifest file
├── service-worker.js   # Service worker for offline support
├── requirement.md      # Requirements documentation
└── README.md          # This file
```

## Tarabalam Reference

The app uses a 9x9 matrix to calculate Tarabalam based on the combination of birth star and day star. The stars are grouped into 9 categories:

1. అశ్విని, మాఘ, మూల (Ashwini, Magha, Moola)
2. భరణి, పూర్వఫల్గుణి, పూర్వాషాఢ (Bharani, Poorvaphalguni, Poorvashadha)
3. కృత్తిక, ఉత్తరఫల్గుణి, ఉత్తరాషాఢ (Kritika, Uttaraphalguni, Uttarashadha)
4. రోహిణి, హస్త, శ్రవణ (Rohini, Hasta, Sravana)
5. మృగశిర, చిత్ర, ధనిష్ట (Mrisgashirsh, Chitra, Dhanishta)
6. ఆర్ద్ర, స్వాతి, శతభిష (Ardra, Swati, Shatabhisha)
7. పునర్వసు, విశాఖ, పూర్వాభాద్ర (Punarvasu, Vishakha, Poorvabhadra)
8. పుష్య, అనురాధ, ఉత్తరాభాద్ర (Pushya, Anuradha, Uttarabhadra)
9. ఆశ్లేష, జ్యేష్ఠ, రేవతి (Ashlesha, Jyeshtha, Revati)

### Tarabalam Meanings (తారాబలం అర్థాలు)

| సంఖ్య | గ్రహం | పేరు | ఫలితం |
| ------ | ------ | ---- | ------ |
| 1 | శని (Shani) | జన్మ (Janma) | మంచిది కాదు (Not Good) |
| 2 | గురు (Guru) | సంపత (Sampatha) | చాలా మంచిది (Very Good) |
| 3 | కుజ (Kuja) | విపత్ (Vipatha) | చెడ్డది (Bad) |
| 4 | రవి (Ravi) | క్షేమ (Kshema) | మంచిది (Good) |
| 5 | రాహు (Rahu) | ప్రత్యక (Pratyaka) | మంచిది కాదు (Not Good) |
| 6 | శుక్ర (Sukra) | సాధన (Sadhana) | చాలా మంచిది (Very Good) |
| 7 | బుధ (Budha) | నైధన (Naidhana) | పూర్తిగా చెడ్డది (Totally Bad) |
| 8 | చంద్ర (Chandra) | మిత్ర (Mitra) | మంచిది (Good) |
| 9 | కేతు (Ketu) | పరమిత్ర (Paramitra) | మంచిది (Good) |

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Opera (latest)
- Mobile browsers (iOS Safari, Chrome Mobile, Samsung Internet)

## Technologies Used

- HTML5
- CSS3 (with Flexbox and Grid)
- Vanilla JavaScript (ES6+)
- Service Workers API
- Web App Manifest

## License

© 2026 తారాబలం కాలిక్యులేటర్ (Tarabalam Calculator). సర్వహక్కులు సురక్షితం (All rights reserved).

## Credits

Built with ❤️ for calculating Tarabalam accurately and conveniently.
