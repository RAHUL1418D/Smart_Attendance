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
using System.IO;
using System.Text.RegularExpressions;

namespace Smart_Attendance
{
    
    public partial class AdmissionDashboard : Window
    {
        public AdmissionDashboard()
        {
            InitializeComponent();
        }

        private void CaptureStudentPhotos_Click(object sender, RoutedEventArgs e)
        {
            string personName = Microsoft.VisualBasic.Interaction.InputBox("Enter the student's name:", "Student Name", "Default Name");
            if (string.IsNullOrWhiteSpace(personName))
            {
                MessageBox.Show("Please enter a valid name.", "Invalid Input", MessageBoxButton.OK, MessageBoxImage.Warning);
                return;
            }

            string pythonPath = @"C:\Users\anant\AppData\Local\Programs\Python\Python310\python.exe";
            string scriptPath = @"C:\MINE\MP\src\capture_faces.py";
            string folderPath = @"C:\MINE\MP\Data\Local";
       
            ProcessStartInfo start = new ProcessStartInfo
            {
                FileName = pythonPath,
                Arguments = $"{scriptPath} {personName}",
                UseShellExecute = false,
                RedirectStandardOutput = true,
                RedirectStandardError = true,
                CreateNoWindow = true
            };

            try
            {
                using (Process process = Process.Start(start))
                {
                    process.WaitForExit();

                    string result = process.StandardOutput.ReadToEnd();
                    string error = process.StandardError.ReadToEnd();

                    if (!string.IsNullOrEmpty(error))
                    {
                        MessageBox.Show($"Error: {error}", "Capture Error", MessageBoxButton.OK, MessageBoxImage.Error);
                    }
                    else
                    {
                        //MessageBox.Show("Photos captured successfully.", "Capture Complete", MessageBoxButton.OK, MessageBoxImage.Information);

                        PhotoCaptureResultWindow resultWindow = new PhotoCaptureResultWindow(folderPath);
                        resultWindow.ShowDialog();
                    }
                }
            }
            catch (Exception ex)
            {
                MessageBox.Show($"An error occurred: {ex.Message}", "Error", MessageBoxButton.OK, MessageBoxImage.Error);
            }
        }

        private async void GetFaces_Click(object sender, RoutedEventArgs e)
        {
            string allFoldersContainer = @"C:\MINE\MP\Data\Local";
            string commandToRun = "python .\\src\\detect_faces.py";

            var folders = Directory.GetDirectories(allFoldersContainer);
            int totalFolders = folders.Length;

            ImageProcessingStatus outputWindow = new ImageProcessingStatus();
            outputWindow.Show();

            ProcessStartInfo startInfo = new ProcessStartInfo()
            {
                FileName = "cmd.exe",
                WorkingDirectory = @"C:\MINE\MP",
                Arguments = $"/C {commandToRun}",
                UseShellExecute = false,
                RedirectStandardOutput = true,
                RedirectStandardError = true,
                CreateNoWindow = true
            };

            Process process = new Process()
            {
                StartInfo = startInfo
            };

            int folderIndex = 0;
            int totalPhotosProcessed = 0;
            int totalPhotosInFolder = 0;

            var photos = Directory.GetFiles(folders[folderIndex], "*.jpg");
            totalPhotosInFolder = photos.Length;

            process.OutputDataReceived += (sender, args) =>
                {
                    if (args.Data != null)
                    {
                        if (args.Data.Contains("Processed"))
                        {
                            outputWindow.AppendProgress($"Photo {totalPhotosProcessed + 1}/{totalPhotosInFolder} processed.");
                            var photoProgress = (double)(totalPhotosProcessed + 1) / totalPhotosInFolder * 100;
                            outputWindow.UpdatePhotoProgress(totalPhotosProcessed + 1, totalPhotosInFolder);
                            totalPhotosProcessed++;
                        }
                        else if (args.Data.Contains("Completed"))
                        {
                            totalPhotosProcessed = 0;
                            folderIndex++;
                            outputWindow.AppendProgress($"Folder {folderIndex} completed.");
                            var folderProgress = (double)folderIndex  / totalFolders * 100;
                            outputWindow.UpdateFolderProgress(folderIndex , totalFolders);
                            if (folderIndex != totalFolders)
                            {
                                var photos = Directory.GetFiles(folders[folderIndex], "*.jpg");
                                totalPhotosInFolder = photos.Length;
                            }
                        }

                        outputWindow.AppendOutput(args.Data);
                    }
                };

                process.ErrorDataReceived += (sender, args) =>
                {
                    if (args.Data != null)
                    {
                        outputWindow.AppendOutput("ERROR: " + args.Data);
                    }
                };

                process.Start();
                process.BeginOutputReadLine();
                process.BeginErrorReadLine();

                await Task.Run(() => process.WaitForExit());
            
            MessageBox.Show("Images processed successfully.", "Processing Complete", MessageBoxButton.OK, MessageBoxImage.Information);
        }

        private async void ExtractEmbeddings_Click(object sender, RoutedEventArgs e)
       {
            string allFoldersContainer = @"C:\MINE\MP\Data\Local_processed";
            string commandToRun = "python .\\src\\extract_embeddings.py";

            var folders = Directory.GetDirectories(allFoldersContainer);
            int totalFolders = folders.Length;

            EmbeddingsExtractingStatus outputWindow = new EmbeddingsExtractingStatus();
            outputWindow.Show();

            ProcessStartInfo startInfo = new ProcessStartInfo
            {
                FileName = "cmd.exe",
                WorkingDirectory = @"C:\MINE\MP",
                Arguments = $"/C {commandToRun}",
                UseShellExecute = false,
                RedirectStandardOutput = true,
                RedirectStandardError = true,
                CreateNoWindow = true
            };

            Process process = new Process()
            {
                StartInfo = startInfo
            };

            int folderIndex = 0;
            int totalPhotosProcessed = 0;
            int totalPhotosInFolder = 0;

            var photos = Directory.GetFiles(folders[folderIndex], "*.jpg");
            totalPhotosInFolder = photos.Length;

            process.OutputDataReceived += (sender, args) =>
                {
                    if (args.Data != null)
                    {
                        //if (args.Data.Contains("Processed"))
                        //{
                        //    outputWindow.AppendProgress($"Photo {totalPhotosProcessed + 1}/{totalPhotosInFolder} processed.");
                        //    var photoProgress = (double)(totalPhotosProcessed + 1) / totalPhotosInFolder * 100;
                        //    outputWindow.UpdatePhotoProgress(totalPhotosProcessed + 1, totalPhotosInFolder);
                        //    totalPhotosProcessed++;
                        //}
                        //else if (args.Data.Contains("Completed"))
                        //{
                        //    totalPhotosProcessed = 0;
                        //    folderIndex++;
                        //    outputWindow.AppendProgress($"Folder {folderIndex} completed.");
                        //    var folderProgress = (double)folderIndex / totalFolders * 100;
                        //    outputWindow.UpdateFolderProgress(folderIndex, totalFolders);
                        //    if (folderIndex != totalFolders)
                        //    {
                        //        var photos = Directory.GetFiles(folders[folderIndex], "*.jpg");
                        //        totalPhotosInFolder = photos.Length;
                        //    }
                        //}
                        outputWindow.AppendOutput(args.Data);
                    }
                };

            process.ErrorDataReceived += (sender, args) =>
            {
                if (args.Data != null)
                {
                    outputWindow.AppendOutput("ERROR: " + args.Data);
                }
            };

            process.Start();
                process.BeginOutputReadLine();
                process.BeginErrorReadLine();

                await Task.Run(() => process.WaitForExit());
            
            MessageBox.Show("Embeddings extracted successfully.", "Extraction Complete", MessageBoxButton.OK, MessageBoxImage.Information);

        }

        private void Recognize_Faces(object sender, RoutedEventArgs e)
        {
            string pythonPath = @"C:\Users\anant\AppData\Local\Programs\Python\Python310\python.exe";
            string scriptPath = @"C:\MINE\MP\src\face_recognition.py";

            ProcessStartInfo start = new ProcessStartInfo
            {
                FileName = pythonPath,
                Arguments = scriptPath,
                UseShellExecute = false,
                RedirectStandardOutput = true,
                RedirectStandardError = true,
                CreateNoWindow = true
            };

            try
            {
                using (Process process = Process.Start(start))
                {
                    process.WaitForExit();


                    string result = process.StandardOutput.ReadToEnd();
                    string error = process.StandardError.ReadToEnd();

                    if (!string.IsNullOrEmpty(error))
                    {
                        MessageBox.Show($"Error: {error}", "Capture Error", MessageBoxButton.OK, MessageBoxImage.Error);
                    }
                    //else
                    //{
                    //    MessageBox.Show("Embeddings extracted successfully.", "Extraction Complete", MessageBoxButton.OK, MessageBoxImage.Information);
                    //}
                }
            }
            catch (Exception ex)
            {
                MessageBox.Show($"An error occurred: {ex.Message}", "Error", MessageBoxButton.OK, MessageBoxImage.Error);
            }
        }
    }
}
