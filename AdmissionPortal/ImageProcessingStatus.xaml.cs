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

namespace Smart_Attendance
{
    public partial class ImageProcessingStatus : Window
    {
        public ImageProcessingStatus()
        {
            InitializeComponent();
        }

        // Method to append progress to the progress tracking TextBox
        public void AppendProgress(string progress)
        {
            // Ensure the UI is updated on the main thread
            Dispatcher.Invoke(() =>
            {
                ProgressTextBox.AppendText(progress + Environment.NewLine);
                ProgressTextBox.ScrollToEnd();  // Optionally scroll to the latest progress
            });
        }

        // Method to append output to the Python output TextBox (kept as is)
        public void AppendOutput(string output)
        {
            // Ensure the UI is updated on the main thread
            Dispatcher.Invoke(() =>
            {
                OutputTextBox.AppendText(output + Environment.NewLine);
                OutputTextBox.ScrollToEnd();  // Optionally scroll to the latest output
            });
        }

        // Method to update the photo progress bar for the current folder
        public void UpdatePhotoProgress(int currentPhoto, int totalPhotos)
        {
            // Ensure the UI is updated on the main thread
            Dispatcher.Invoke(() =>
            {
                // Check to avoid division by zero
                if (totalPhotos > 0)
                {
                    PhotoProgressBar.Value = (double)currentPhoto / totalPhotos * 100;
                }
            });
        }

        public void UpdateFolderProgress(int currentFolder, int totalFolders)
        {
            // Ensure the UI is updated on the main thread
            Dispatcher.Invoke(() =>
            {
                // Check to avoid division by zero
                if (totalFolders > 0)
                {
                    FolderProgressBar.Value = (double)currentFolder / totalFolders * 100;
                }
            });
        }

        private void ProgressTextBox_TextChanged(object sender, TextChangedEventArgs e)
        {

        }
    }
}

