@echo off
echo Updating MySQL database with Hindu deity names...
echo.
echo Please enter your MySQL root password when prompted.
echo.

mysql -u root -p maintenance_tracking_db < "update_names_hindu.sql"

echo.
echo Update complete! Press any key to exit...
pause > nul
