using System;
using System.Windows;

namespace Smart_Attendance
{
    public partial class MainWindow : Window
    {
        private string selectedRole;

        public MainWindow()
        {
            InitializeComponent();
        }

        private void LecturerButton_Click(object sender, RoutedEventArgs e)
        {
            selectedRole = "Lecturer";
            LoginPopup.IsOpen = true;
            Role.Text = "Lecturer Login";
        }

        private void AdminButton_Click(object sender, RoutedEventArgs e)
        {
            selectedRole = "Admin";
            LoginPopup.IsOpen = true;
            Role.Text = "Admin Login";
        }

        private void AdmissionButton_Click(object sender, RoutedEventArgs e)
        {
            selectedRole = "AdmissionOfficer";
            LoginPopup.IsOpen = true;
            Role.Text = "Admission Officer Login";
        }

        private void LoginButton_Click(object sender, RoutedEventArgs e)
        {
            string username = UsernameTextBox.Text;
            string password = PasswordBox.Password;

            ErrorMessage.Text = "";
            ErrorMessage.Visibility = Visibility.Collapsed;

            if (string.IsNullOrWhiteSpace(username))
            {
                ErrorMessage.Text = "Please enter your username.";
                ErrorMessage.Visibility = Visibility.Visible;
                return;
            }
            if (string.IsNullOrWhiteSpace(password))
            {
                ErrorMessage.Text = "Please enter your password.";
                ErrorMessage.Visibility = Visibility.Visible;
                return;
            }

            if (IsValidLogin(username, password))
            {
                LoginPopup.IsOpen = false;

                if (selectedRole == "Admin")
                {
                    AdminDashboard AdminDashboard = new AdminDashboard();
                    AdminDashboard.Show();
                }
                else if (selectedRole == "AdmissionOfficer")
                {
                    AdmissionDashboard AdmissionDashboard = new AdmissionDashboard();
                    AdmissionDashboard.Show();
                }
            }
            else
            {
                ErrorMessage.Text = "Invalid username or password.";
                ErrorMessage.Visibility = Visibility.Visible;
            }
        }

        private bool IsValidLogin(string username, string password)
        {
            if (selectedRole == "Admin")
            {
                return username == "adm" && password == "adm";
            }
            else if (selectedRole == "AdmissionOfficer")
            {
                return username == "ad" && password == "ad";
            }
            else
            {
                return false;
            }
        }
    }
}
