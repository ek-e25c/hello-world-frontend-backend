package dk.ek.demo;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Component;

@Component
@Profile("!mysql")
public class InitDatabase implements CommandLineRunner {

    private final TodoItemRepository todoItemRepository;

    public InitDatabase(TodoItemRepository todoItemRepository) {
        this.todoItemRepository = todoItemRepository;
    }

    @Override
    public void run(String... args) throws Exception {
        todoItemRepository.save(new TodoItem("Køb mælk"));
        todoItemRepository.save(new TodoItem("Afslut projekt"));
        todoItemRepository.save(new TodoItem("Læs bog"));
        todoItemRepository.save(new TodoItem("Gå en tur"));
        todoItemRepository.save(new TodoItem("Ring til mor"));
    }
}
