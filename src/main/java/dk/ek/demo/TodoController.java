package dk.ek.demo;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.ResponseBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
public class TodoController {
    @Autowired
    private TodoItemRepository todoItemRepository;

    @GetMapping("/api/todos")
    @ResponseBody
    public List<TodoItem> getItems() {
        return todoItemRepository.findAll();
    }
}
