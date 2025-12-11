// 全局变量
let uploadedImage = null;
let generatedCanvas = null;

// DOM元素
const imageInput = document.getElementById('imageInput');
const uploadBtn = document.getElementById('uploadBtn');
const fileName = document.getElementById('fileName');
const generateBtn = document.getElementById('generateBtn');
const saveBtn = document.getElementById('saveBtn');
const previewCanvas = document.getElementById('previewCanvas');
const placeholder = document.getElementById('placeholder');

// 字幕设置元素
const captionHeightInput = document.getElementById('captionHeight');
const fontSizeInput = document.getElementById('fontSize');
const fontColorInput = document.getElementById('fontColor');
const fontColorText = document.getElementById('fontColorText');
const outlineColorInput = document.getElementById('outlineColor');
const outlineColorText = document.getElementById('outlineColorText');
const fontFamilySelect = document.getElementById('fontFamily');
const fontWeightSelect = document.getElementById('fontWeight');
const captionContent = document.getElementById('captionContent');

// 初始化
function init() {
    setupEventListeners();
    updateGenerateButton();
}

// 设置事件监听器
function setupEventListeners() {
    // 图片上传
    uploadBtn.addEventListener('click', () => imageInput.click());
    imageInput.addEventListener('change', handleImageUpload);
    
    // 颜色选择器同步
    fontColorInput.addEventListener('input', () => {
        fontColorText.value = fontColorInput.value;
        updatePreview();
    });
    
    outlineColorInput.addEventListener('input', () => {
        outlineColorText.value = outlineColorInput.value;
        updatePreview();
    });
    
    // 字幕设置变化
    captionHeightInput.addEventListener('input', updatePreview);
    fontSizeInput.addEventListener('input', updatePreview);
    fontFamilySelect.addEventListener('change', updatePreview);
    fontWeightSelect.addEventListener('change', updatePreview);
    captionContent.addEventListener('input', updatePreview);
    
    // 按钮事件
    generateBtn.addEventListener('click', generateImage);
    saveBtn.addEventListener('click', saveImage);
}

// 处理图片上传
function handleImageUpload(e) {
    const file = e.target.files[0];
    if (!file) return;
    
    // 检查文件类型
    if (!file.type.startsWith('image/')) {
        alert('请选择图片文件！');
        return;
    }
    
    // 检查文件大小（最大5MB）
    if (file.size > 5 * 1024 * 1024) {
        alert('图片大小不能超过5MB！');
        return;
    }
    
    // 显示文件名
    fileName.textContent = file.name;
    
    // 读取图片文件
    const reader = new FileReader();
    reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
            uploadedImage = img;
            updateGenerateButton();
            updatePreview();
        };
        img.src = event.target.result;
    };
    reader.readAsDataURL(file);
}

// 更新生成按钮状态
function updateGenerateButton() {
    generateBtn.disabled = !uploadedImage;
}

// 获取字幕设置
function getCaptionSettings() {
    return {
        height: parseInt(captionHeightInput.value),
        fontSize: parseInt(fontSizeInput.value),
        fontColor: fontColorInput.value,
        outlineColor: outlineColorInput.value,
        fontFamily: fontFamilySelect.value,
        fontWeight: fontWeightSelect.value,
        content: captionContent.value
    };
}

// 更新预览
function updatePreview() {
    if (!uploadedImage) return;
    
    const ctx = previewCanvas.getContext('2d');
    const settings = getCaptionSettings();
    
    // 解析字幕内容为行
    const captionLines = settings.content.split('\n').filter(line => line.trim() !== '');
    
    // 计算Canvas尺寸
    const imgWidth = uploadedImage.width;
    const imgHeight = uploadedImage.height;
    const totalCaptionHeight = settings.height * captionLines.length;
    
    // 设置Canvas尺寸
    previewCanvas.width = imgWidth;
    previewCanvas.height = imgHeight + totalCaptionHeight;
    
    // 绘制图片
    ctx.drawImage(uploadedImage, 0, 0);
    
    // 绘制字幕
    if (captionLines.length > 0) {
        drawCaptions(ctx, imgWidth, imgHeight, captionLines, settings);
    }
    
    // 显示Canvas，隐藏占位符
    previewCanvas.style.display = 'block';
    placeholder.style.display = 'none';
}

// 绘制字幕
function drawCaptions(ctx, imgWidth, imgHeight, captionLines, settings) {
    const { height, fontSize, fontColor, outlineColor, fontFamily, fontWeight } = settings;
    
    for (let i = 0; i < captionLines.length; i++) {
        const line = captionLines[i];
        const yPosition = imgHeight + (i + 1) * height - height / 2 + fontSize / 3;
        
        // 绘制文字背景（切割感）
        ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
        ctx.fillRect(0, imgHeight + i * height, imgWidth, height);
        
        // 设置文字样式
        ctx.font = `${fontWeight} ${fontSize}px ${fontFamily}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        // 绘制文字轮廓
        ctx.strokeStyle = outlineColor;
        ctx.lineWidth = 2;
        ctx.strokeText(line, imgWidth / 2, yPosition);
        
        // 绘制文字
        ctx.fillStyle = fontColor;
        ctx.fillText(line, imgWidth / 2, yPosition);
    }
}

// 生成图片
function generateImage() {
    if (!uploadedImage) return;
    
    // 创建新的Canvas用于生成最终图片
    const finalCanvas = document.createElement('canvas');
    const ctx = finalCanvas.getContext('2d');
    const settings = getCaptionSettings();
    
    // 解析字幕内容为行
    const captionLines = settings.content.split('\n').filter(line => line.trim() !== '');
    
    // 计算Canvas尺寸
    const imgWidth = uploadedImage.width;
    const imgHeight = uploadedImage.height;
    const totalCaptionHeight = settings.height * captionLines.length;
    
    // 设置Canvas尺寸
    finalCanvas.width = imgWidth;
    finalCanvas.height = imgHeight + totalCaptionHeight;
    
    // 绘制图片
    ctx.drawImage(uploadedImage, 0, 0);
    
    // 绘制字幕
    if (captionLines.length > 0) {
        drawCaptions(ctx, imgWidth, imgHeight, captionLines, settings);
    }
    
    // 保存生成的Canvas
    generatedCanvas = finalCanvas;
    
    // 更新保存按钮状态
    saveBtn.disabled = false;
    
    // 更新预览
    updatePreview();
    
    alert('图片生成成功！');
}

// 保存图片
function saveImage() {
    if (!generatedCanvas) return;
    
    // 创建下载链接
    const link = document.createElement('a');
    link.download = 'captioned-image.png';
    link.href = generatedCanvas.toDataURL('image/png');
    link.click();
    
    alert('图片保存成功！');
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', init);