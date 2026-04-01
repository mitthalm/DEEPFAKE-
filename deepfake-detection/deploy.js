const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 DEEPfakeAI Deployment Script\n');

// Check if build folder exists
if (!fs.existsSync('build')) {
  console.log('📦 Building application...');
  try {
    execSync('npm run build', { stdio: 'inherit' });
    console.log('✅ Build completed successfully!');
  } catch (error) {
    console.error('❌ Build failed:', error.message);
    process.exit(1);
  }
} else {
  console.log('✅ Build folder already exists');
}

// Check build folder contents
const buildFiles = fs.readdirSync('build');
console.log(`📁 Build folder contains ${buildFiles.length} files`);

// Create deployment info
const deployInfo = {
  deployTime: new Date().toISOString(),
  buildFiles: buildFiles,
  buildSize: buildFiles.length,
  instructions: {
    netlify: "Drag the 'build' folder to netlify.com",
    vercel: "Run 'vercel --prod' in this directory",
    github: "Push to GitHub and enable GitHub Pages"
  }
};

fs.writeFileSync('deploy-info.json', JSON.stringify(deployInfo, null, 2));
console.log('📋 Deployment info saved to deploy-info.json');

console.log('\n🎯 Ready to deploy!');
console.log('\n📱 Quick Options:');
console.log('1. Netlify: Drag build folder to netlify.com');
console.log('2. Vercel: Run "vercel --prod"');
console.log('3. GitHub Pages: Push and enable Pages');
console.log('\n📖 See DEPLOYMENT_GUIDE.md for detailed instructions.');
