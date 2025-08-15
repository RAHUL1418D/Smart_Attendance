using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Windows;
using System.Windows.Controls;
using System.Windows.Data;
using System.Windows.Documents;
using System.Windows.Input;
using System.Windows.Media;
using System.Windows.Media.Imaging;
using System.Windows.Shapes;
using System.Diagnostics;

namespace Smart_Attendance
{
    public partial class PhotoCaptureResultWindow : Window
    {
        public string FolderPath { get; set; }

        public PhotoCaptureResultWindow(string folderPath)
        {
            InitializeComponent();
            FolderPath = folderPath;
        }

        private void btnOpenFolder_Click(object sender, RoutedEventArgs e)
        {
            try
            {
                Process.Start("explorer.exe", FolderPath); // Opens the folder in File Explorer
                this.Close(); // Close the current window
            }
            catch (Exception ex)
            {
                MessageBox.Show($"Error opening folder: {ex.Message}", "Error", MessageBoxButton.OK, MessageBoxImage.Error);
            }
        }

        private void btnCancel_Click(object sender, RoutedEventArgs e)
        {
            this.Close(); // Close the window and return to the previous window
        }
    }
}


//namespace Smart_Attendance
//{
//    /// <summary>
//    /// Interaction logic for PhotoCaptureResultWindow.xaml
//    /// </summary>
//    public partial class PhotoCaptureResultWindow : Window
//    {
//        public PhotoCaptureResultWindow()
//        {
//            InitializeComponent();
//        }
//    }
//}
