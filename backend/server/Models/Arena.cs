using System.ComponentModel.DataAnnotations;

namespace server.Models;

public class ArenaDeck
{
    [MaxLength(64)] public string Id { get; set; } = Guid.NewGuid().ToString();
    public Guid? UserId { get; set; }
    public User? User { get; set; }
    [MaxLength(80)] public string Title { get; set; } = "";
    [MaxLength(120)] public string Subtitle { get; set; } = "";
    [MaxLength(20)] public string Level { get; set; } = "TÙY CHỈNH";
    public string WordsJson { get; set; } = "[]";
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}

public class ArenaMatch
{
    public Guid Id { get; set; }
    public Guid UserId { get; set; }
    public User User { get; set; } = null!;
    public string PayloadJson { get; set; } = "{}";
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}

public class ArenaProfile
{
    [Key] public Guid UserId { get; set; }
    public User User { get; set; } = null!;
    [MaxLength(40)] public string PlayerOne { get; set; } = "shadow-knight";
    [MaxLength(40)] public string PlayerTwo { get; set; } = "wolf-swordsman";
}

public class ArenaWord
{
    [Required, StringLength(60, MinimumLength = 1)] public string En { get; set; } = "";
    [Required, StringLength(100, MinimumLength = 1)] public string Vi { get; set; } = "";
    [StringLength(120)] public string Ipa { get; set; } = "";
}

public class ArenaDeckRequest
{
    [Required, StringLength(80, MinimumLength = 1)] public string Title { get; set; } = "";
    [Required, MinLength(4), MaxLength(200)] public List<ArenaWord> Words { get; set; } = [];
}

public class ArenaStats
{
    [Range(0, 10000)] public int Correct { get; set; }
    [Range(0, 10000)] public int Attempts { get; set; }
    [Range(0, 10000)] public int MaxCombo { get; set; }
    [Range(0, 100000)] public double ResponseTotal { get; set; }
    [Range(0, 1000)] public int Damage { get; set; }
}

public class ArenaMatchRequest
{
    public Guid Id { get; set; }
    [Required, RegularExpression("^(bot|duel)$")] public string Mode { get; set; } = "bot";
    [Required, RegularExpression("^(easy|medium|hard)$")] public string Difficulty { get; set; } = "medium";
    [Required, StringLength(80)] public string Topic { get; set; } = "";
    [Required, MinLength(2), MaxLength(2)] public List<string> Characters { get; set; } = [];
    [Range(0, 1)] public int Winner { get; set; }
    [Range(1, 10000)] public int Rounds { get; set; }
    [Required, MinLength(2), MaxLength(2)] public List<ArenaStats> Stats { get; set; } = [];
    [Required, MaxLength(200)] public List<ArenaWord> Missed { get; set; } = [];
}

public class ArenaProfileRequest
{
    [Required, MaxLength(40)] public string PlayerOne { get; set; } = "shadow-knight";
    [Required, MaxLength(40)] public string PlayerTwo { get; set; } = "wolf-swordsman";
}
