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
using System.Windows.Media.Animation;
using System.Windows.Media.Imaging;
using System.Windows.Shapes;

namespace Smart_Attendance
{
    public partial class EmbeddingsExtractingStatus : Window
    {
        public EmbeddingsExtractingStatus()
        {
            InitializeComponent();
        }

        private void Window_Loaded(object sender, RoutedEventArgs e)
        {
            Storyboard blinkingStoryboard = (Storyboard)this.Resources["BlinkingStoryboard"];
            blinkingStoryboard.Begin(OutputTextBox,true);
        }

        public void AppendOutput(string output)
        {
            Dispatcher.Invoke(() =>
            {
                Storyboard blinkingStoryboard = (Storyboard)this.Resources["BlinkingStoryboard"];
                //blinkingStoryboard.SeekAlignedToLastTick(OutputTextBox, TimeSpan.Zero, TimeSeekOrigin.BeginTime);
                blinkingStoryboard.Stop(OutputTextBox);

                OutputTextBox.AppendText(output + Environment.NewLine);
                OutputTextBox.ScrollToEnd();
            });
        }

    }
}
