using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using TaskManagerAPI.Models;
using TaskManagerAPI.Services;

namespace TaskManagerAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize] // 🔐 Protect ALL endpoints
    public class TasksController : ControllerBase
    {
        private readonly ITaskService _service;

        public TasksController(ITaskService service)
        {
            _service = service;
        }

        // GET: api/tasks
        [HttpGet]
        public IActionResult GetAll()
        {
            return Ok(_service.GetTasks());
        }

        // GET: api/tasks/{id}
        [HttpGet("{id}")]
        public IActionResult Get(int id)
        {
            var task = _service.GetTask(id);
            if (task == null)
                return NotFound();

            return Ok(task);
        }

        // POST: api/tasks
        [HttpPost]
        public IActionResult Create([FromBody] TaskItem task)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            _service.CreateTask(task);
            return Ok(task);
        }

        // PUT: api/tasks/{id}
        [HttpPut("{id}")]
        public IActionResult Update(int id, [FromBody] TaskItem task)
        {
            if (id != task.Id)
                return BadRequest();

            _service.UpdateTask(task);
            return Ok(task);
        }

        // DELETE: api/tasks/{id}
        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            _service.DeleteTask(id);
            return Ok();
        }
    }
}