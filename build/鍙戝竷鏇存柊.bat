@echo off
chcp 65001 >nul
cd /d "%~dp0.."
if "%GH_TOKEN%"=="" (
 echo 请先设置 GitHub 发布令牌环境变量 GH_TOKEN。
 echo 令牌需要对 yexiaobai0124/jiaduobao-updates 仓库有 Contents 与 Releases 写权限。
 pause
 exit /b 1
)
call npm install || goto :error
call npm run publish:win || goto :error
echo 发布完成。请到 GitHub Releases 检查安装包和 latest.yml。
pause
exit /b 0
:error
echo 发布失败，请检查 GH_TOKEN、仓库权限和网络。
pause
exit /b 1
