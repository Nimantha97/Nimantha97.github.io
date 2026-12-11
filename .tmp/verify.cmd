@echo off
cd /d c:\Personal\Nimantha97.github.io
call npx tsc -p tsconfig.app.json --noEmit > .tmp\v_tsc.txt 2>&1
echo EXIT %ERRORLEVEL% >> .tmp\v_tsc.txt
call npx eslint . > .tmp\v_lint.txt 2>&1
echo EXIT %ERRORLEVEL% >> .tmp\v_lint.txt
call npx vitest --run > .tmp\v_test.txt 2>&1
echo EXIT %ERRORLEVEL% >> .tmp\v_test.txt
call npx vite build > .tmp\v_build.txt 2>&1
echo EXIT %ERRORLEVEL% >> .tmp\v_build.txt
echo ALL_DONE > .tmp\v_done.txt
