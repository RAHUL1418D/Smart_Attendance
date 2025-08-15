using System;
using System.Windows;
using System.Windows.Media;
using System.Windows.Media.Animation;

namespace Smart_Attendance
{
    public partial class Window1 : Window
    {
        private double last_value = 0;

        public Window1()
        {
            InitializeComponent();
            Loaded += Window1_Loaded;
        }

        private void Window1_Loaded(object sender, RoutedEventArgs e)
        {
            StartAnimation(last_value);
            AdjustTextSize();
        }

        private void Window1_SizeChanged(object sender, SizeChangedEventArgs e)
        {
            AdjustTextSize();

            StartAnimation(last_value);
        }

        private void StartAnimation(double startValue)
        {
            Storyboard storyboard = new Storyboard();

            double translateY = this.ActualHeight * 0.4;

            DoubleAnimation moveUpAnimation = new DoubleAnimation
            {
                From = startValue,
                To = -translateY,
                Duration = new Duration(TimeSpan.FromSeconds(2)),
                AutoReverse = false
            };

            Storyboard.SetTarget(moveUpAnimation, titleText);
            Storyboard.SetTargetProperty(moveUpAnimation, new PropertyPath("(UIElement.RenderTransform).(TranslateTransform.Y)"));

            double fontSize = Math.Min(this.ActualWidth, this.ActualHeight) * 0.1;
            fontSize = Math.Max(fontSize, 20);

            DoubleAnimation fontSizeAnimation = new DoubleAnimation
            {
                From = 20,
                To = fontSize,
                Duration = new Duration(TimeSpan.FromSeconds(2)),
                AutoReverse = false
            };

            Storyboard.SetTarget(fontSizeAnimation, titleText);
            Storyboard.SetTargetProperty(fontSizeAnimation, new PropertyPath("FontSize"));

            storyboard.Children.Add(moveUpAnimation);
            storyboard.Children.Add(fontSizeAnimation);

            titleText.RenderTransform = new TranslateTransform();

            moveUpAnimation.Completed += (s, e) =>
            {
                last_value = -translateY;
            };

            storyboard.Begin();
        }

        private void AdjustTextSize()
        {
            double fontSize = Math.Min(this.ActualWidth, this.ActualHeight) * 0.1;
            fontSize = Math.Max(fontSize, 20);
            titleText.FontSize = fontSize;
        }
    }
}
