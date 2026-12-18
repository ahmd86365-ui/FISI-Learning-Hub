import javax.swing.*;
import javax.swing.border.*;
import java.awt.*;
import java.awt.event.*;
import java.util.ArrayList;

public class ModernTaskManager extends JFrame {

    private final Color BG = new Color(15, 17, 26);
    private final Color PANEL = new Color(25, 28, 40);
    private final Color PURPLE = new Color(139, 92, 246);
    private final Color WHITE = new Color(240, 240, 250);
    private final Color MUTED = new Color(150, 155, 175);

    private final ArrayList<Task> tasks = new ArrayList<>();
    private final JPanel taskList = new JPanel();
    private final JLabel stats = new JLabel();

    static class Task {
        String title;
        boolean completed;

        Task(String title) {
            this.title = title;
            this.completed = false;
        }
    }

    public ModernTaskManager() {
        setTitle("NEXUS | Task Manager");
        setSize(950, 650);
        setMinimumSize(new Dimension(750, 500));
        setDefaultCloseOperation(JFrame.EXIT_ON_CLOSE);
        setLocationRelativeTo(null);
        getContentPane().setBackground(BG);
        setLayout(new BorderLayout());

        add(createSidebar(), BorderLayout.WEST);
        add(createMainPanel(), BorderLayout.CENTER);

        refreshTasks();
        setVisible(true);
    }

    private JPanel createSidebar() {
        JPanel sidebar = new JPanel();
        sidebar.setPreferredSize(new Dimension(210, 0));
        sidebar.setBackground(PANEL);
        sidebar.setLayout(new BoxLayout(sidebar, BoxLayout.Y_AXIS));
        sidebar.setBorder(new EmptyBorder(30, 20, 20, 20));

        JLabel logo = new JLabel("✦ NEXUS");
        logo.setForeground(PURPLE);
        logo.setFont(new Font("SansSerif", Font.BOLD, 25));

        JLabel subtitle = new JLabel("PRODUCTIVITY");
        subtitle.setForeground(MUTED);
        subtitle.setFont(new Font("SansSerif", Font.BOLD, 10));

        JLabel menu = new JLabel(
            "<html><br><br><font color='#8B5CF6'>▣</font> &nbsp; Dashboard<br><br>" +
            "<font color='#9999AA'>☷</font> &nbsp; My Tasks<br><br>" +
            "<font color='#9999AA'>◷</font> &nbsp; Overview</html>"
        );
        menu.setForeground(WHITE);
        menu.setFont(new Font("SansSerif", Font.PLAIN, 15));

        sidebar.add(logo);
        sidebar.add(Box.createVerticalStrut(5));
        sidebar.add(subtitle);
        sidebar.add(menu);

        return sidebar;
    }

    private JPanel createMainPanel() {
        JPanel main = new JPanel(new BorderLayout(20, 20));
        main.setBackground(BG);
        main.setBorder(new EmptyBorder(30, 30, 30, 30));

        JPanel header = new JPanel(new BorderLayout());
        header.setBackground(BG);

        JLabel title = new JLabel("Dashboard");
        title.setForeground(WHITE);
        title.setFont(new Font("SansSerif", Font.BOLD, 30));

        JLabel welcome = new JLabel("Welcome back! Manage your day.");
        welcome.setForeground(MUTED);
        welcome.setFont(new Font("SansSerif", Font.PLAIN, 13));

        JPanel titleBox = new JPanel();
        titleBox.setBackground(BG);
        titleBox.setLayout(new BoxLayout(titleBox, BoxLayout.Y_AXIS));
        titleBox.add(title);
        titleBox.add(Box.createVerticalStrut(7));
        titleBox.add(welcome);

        header.add(titleBox, BorderLayout.WEST);

        JButton addButton = new JButton("+ Add Task");
        styleButton(addButton);
        addButton.addActionListener(e -> addTask());

        header.add(addButton, BorderLayout.EAST);

        JPanel content = new JPanel(new BorderLayout(15, 15));
        content.setBackground(BG);

        JPanel cards = new JPanel(new GridLayout(1, 3, 15, 0));
        cards.setBackground(BG);

        cards.add(createCard("TOTAL TASKS", "0", "All your tasks"));
        cards.add(createCard("COMPLETED", "0", "Successfully done"));
        cards.add(createCard("PENDING", "0", "Still in progress"));

        JPanel listPanel = new JPanel(new BorderLayout(10, 15));
        listPanel.setBackground(PANEL);
        listPanel.setBorder(new EmptyBorder(20, 20, 20, 20));

        JLabel listTitle = new JLabel("My Tasks");
        listTitle.setForeground(WHITE);
        listTitle.setFont(new Font("SansSerif", Font.BOLD, 20));

        stats.setForeground(MUTED);
        stats.setFont(new Font("SansSerif", Font.PLAIN, 12));

        JPanel listHeader = new JPanel(new BorderLayout());
        listHeader.setBackground(PANEL);
        listHeader.add(listTitle, BorderLayout.WEST);
        listHeader.add(stats, BorderLayout.EAST);

        taskList.setBackground(PANEL);
        taskList.setLayout(new BoxLayout(taskList, BoxLayout.Y_AXIS));

        JScrollPane scroll = new JScrollPane(taskList);
        scroll.setBorder(null);
        scroll.getViewport().setBackground(PANEL);

        listPanel.add(listHeader, BorderLayout.NORTH);
        listPanel.add(scroll, BorderLayout.CENTER);

        content.add(cards, BorderLayout.NORTH);
        content.add(listPanel, BorderLayout.CENTER);

        main.add(header, BorderLayout.NORTH);
        main.add(content, BorderLayout.CENTER);

        return main;
    }

    private JPanel createCard(String name, String number, String description) {
        JPanel card = new JPanel();
        card.setBackground(PANEL);
        card.setLayout(new BoxLayout(card, BoxLayout.Y_AXIS));
        card.setBorder(new EmptyBorder(15, 15, 15, 15));

        JLabel label = new JLabel(name);
        label.setForeground(MUTED);
        label.setFont(new Font("SansSerif", Font.BOLD, 11));

        JLabel value = new JLabel(number);
        value.setName(name);
        value.setForeground(PURPLE);
        value.setFont(new Font("SansSerif", Font.BOLD, 30));

        JLabel desc = new JLabel(description);
        desc.setForeground(MUTED);
        desc.setFont(new Font("SansSerif", Font.PLAIN, 11));

        card.add(label);
        card.add(Box.createVerticalStrut(8));
        card.add(value);
        card.add(Box.createVerticalStrut(5));
        card.add(desc);

        return card;
    }

    private void styleButton(JButton button) {
        button.setBackground(PURPLE);
        button.setForeground(Color.WHITE);
        button.setFont(new Font("SansSerif", Font.BOLD, 13));
        button.setFocusPainted(false);
        button.setBorder(new EmptyBorder(12, 18, 12, 18));
        button.setCursor(new Cursor(Cursor.HAND_CURSOR));
    }

    private void addTask() {
        String title = JOptionPane.showInputDialog(
            this, "Enter your new task:"
        );

        if (title != null && !title.trim().isEmpty()) {
            tasks.add(new Task(title.trim()));
            refreshTasks();
        }
    }

    private void refreshTasks() {
        taskList.removeAll();

        int completed = 0;

        for (Task task : tasks) {
            if (task.completed) completed++;

            JPanel row = new JPanel(new BorderLayout(10, 0));
            row.setBackground(new Color(34, 37, 51));
            row.setBorder(new EmptyBorder(12, 12, 12, 12));
            row.setMaximumSize(new Dimension(Integer.MAX_VALUE, 55));

            JCheckBox check = new JCheckBox(task.title);
            check.setSelected(task.completed);
            check.setBackground(row.getBackground());
            check.setForeground(WHITE);
            check.setFont(new Font("SansSerif", Font.PLAIN, 13));

            check.addActionListener(e -> {
                task.completed = check.isSelected();
                refreshTasks();
            });

            JButton delete = new JButton("✕");
            delete.setForeground(new Color(255, 100, 110));
            delete.setBackground(row.getBackground());
            delete.setBorderPainted(false);
            delete.setFocusPainted(false);

            delete.addActionListener(e -> {
                tasks.remove(task);
                refreshTasks();
            });

            row.add(check, BorderLayout.CENTER);
            row.add(delete, BorderLayout.EAST);

            taskList.add(row);
            taskList.add(Box.createVerticalStrut(8));
        }

        int pending = tasks.size() - completed;

        stats.setText(tasks.size() + " tasks total");

        updateCard("TOTAL TASKS", tasks.size());
        updateCard("COMPLETED", completed);
        updateCard("PENDING", pending);

        if (tasks.isEmpty()) {
            JLabel empty = new JLabel("No tasks yet. Add your first task!");
            empty.setForeground(MUTED);
            empty.setBorder(new EmptyBorder(25, 5, 25, 5));
            taskList.add(empty);
        }

        taskList.revalidate();
        taskList.repaint();
    }

    private void updateCard(String name, int number) {
        // Find dashboard card labels and update their values.
        updateLabels(getContentPane(), name, number);
    }

    private void updateLabels(Container container, String name, int number) {
        for (Component component : container.getComponents()) {
            if (component instanceof JLabel) {
                JLabel label = (JLabel) component;
                if (name.equals(label.getName())) {
                    label.setText(String.valueOf(number));
                }
            }

            if (component instanceof Container) {
                updateLabels((Container) component, name, number);
            }
        }
    }

    public static void main(String[] args) {
        SwingUtilities.invokeLater(ModernTaskManager::new);
    }
}