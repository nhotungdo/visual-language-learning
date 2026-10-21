using Microsoft.EntityFrameworkCore;
using server.Models;

namespace server.Data;

/// <summary>
/// Seeder runtime idempotent: chỉ chèn từ vựng chưa tồn tại (so khớp theo Word + LanguageId).
/// Chạy sau db.Database.Migrate() trong Program.cs — an toàn khi khởi động lại nhiều lần.
/// </summary>
public static class DbSeeder
{
    public static int SeedVocabularies(AppDbContext context, ILogger logger)
    {
        var seedRows = VocabularySeedData.GetAll();
        var existing = context.Vocabularies
            .Where(v => seedRows.Select(s => s.Word).Contains(v.Word))
            .ToList();

        var existingKeys = new HashSet<string>(
            existing.Select(v => $"{v.Word}|{v.LanguageId}"),
            StringComparer.Ordinal);

        var pending = new List<Vocabulary>();
        var patched = new List<Vocabulary>();
        foreach (var row in seedRows)
        {
            if (existingKeys.Remove($"{row.Word}|{row.LanguageId}"))
            {
                // DB đã có từ này: vá các trường còn thiếu/null từ dữ liệu seed
                var entity = existing.FirstOrDefault(v => v.Word == row.Word && v.LanguageId == row.LanguageId);
                if (entity != null && (
                    entity.Meaning == null || entity.Pronunciation == null ||
                    entity.Reading == null || entity.Example == null ||
                    entity.Category == null || entity.LevelId == null))
                {
                    entity.Pronunciation ??= row.Pronunciation;
                    entity.Meaning ??= row.Meaning;
                    entity.Reading ??= row.Reading;
                    entity.Example ??= row.Example;
                    entity.Category ??= row.Category;
                    entity.LevelId ??= row.LevelId;
                    patched.Add(entity);
                }
            }
            else
            {
                pending.Add(row);
            }
        }

        if (pending.Count > 0)
        {
            context.Vocabularies.AddRange(pending);
        }
        if (patched.Count > 0)
        {
            context.Vocabularies.UpdateRange(patched);
        }

        if (pending.Count == 0 && patched.Count == 0)
        {
            logger.LogInformation("Vocabulary seed: nothing to insert or patch (all {Total} rows already present).", seedRows.Length);
            return 0;
        }

        context.SaveChanges();
        logger.LogInformation("Vocabulary seed: inserted {Inserted}, patched {Patched} (total target {Total}).", pending.Count, patched.Count, seedRows.Length);
        return pending.Count + patched.Count;
    }

    /// <summary>
    /// Seed ảnh mẫu cho một số từ có ảnh thật đã verified (unsplash) từ trang HomePage.
    /// Idempotent: chỉ thêm ảnh cho từ chưa có ảnh nào trong vocabulary_images.
    /// </summary>
    public static int SeedVocabularyImages(AppDbContext context, ILogger logger)
    {
        // (word, languageId, imageUrl)
        var sampleImages = new (string Word, int LanguageId, string Url)[]
        {
            ("本", 2, "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=600&h=400&fit=crop"),      // book
            ("図書館", 2, "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&h=400&fit=crop"),  // library
            ("読む", 2, "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&h=400&fit=crop"),    // read/study
        };

        var added = 0;
        foreach (var (word, languageId, url) in sampleImages)
        {
            var vocab = context.Vocabularies
                .Include(v => v.VocabularyImages)
                .FirstOrDefault(v => v.Word == word && v.LanguageId == languageId);
            if (vocab == null || vocab.VocabularyImages.Any()) continue;

            vocab.VocabularyImages.Add(new VocabularyImage { VocabularyId = vocab.Id, ImageUrl = url });
            added++;
        }

        if (added > 0)
        {
            context.SaveChanges();
            logger.LogInformation("Vocabulary image seed: added {Added} images.", added);
        }
        else
        {
            logger.LogInformation("Vocabulary image seed: nothing to add.");
        }
        return added;
    }
}
