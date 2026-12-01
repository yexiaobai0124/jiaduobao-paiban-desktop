@echo off
chcp 65001 >nul
cd /d "%~dp0.."
echo [1/3] 检查 Node.js 与 npm
node -v || goto :error
npm -v || goto :error
echo [2/3] 安装依赖
call npm install || goto :error
echo [3/3] 构建 Windows 安装版与便携版
call npm run build:win || goto :error
echo.
echo 构建完成，文件位于 dist 文件夹。
pause
exit /b 0
:error
echo 构建失败。请确认使用 Windows 10/11、已安装 Node.js LTS，并检查网络。
pause
exit /b 1
