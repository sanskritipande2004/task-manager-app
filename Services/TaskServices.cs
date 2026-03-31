using TaskManagerAPI.Models;
using TaskManagerAPI.Repositories;

namespace TaskManagerAPI.Services
{
    public class TaskService : ITaskService
    {
        private readonly ITaskRepository _repo;

        public TaskService(ITaskRepository repo)
        {
            _repo = repo;
        }

        public IEnumerable<TaskItem> GetTasks()
        {
            return _repo.GetAll();
        }

        public TaskItem GetTask(int id)
        {
            return _repo.GetById(id);
        }

        public void CreateTask(TaskItem task)
        {
            _repo.Add(task);
            _repo.Save();
        }

        public void UpdateTask(TaskItem task)
        {
            _repo.Update(task);
            _repo.Save();
        }

        public void DeleteTask(int id)
        {
            _repo.Delete(id);
            _repo.Save();
        }
    }
}