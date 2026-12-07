using server.Models;

namespace server.Data;

/// <summary>
/// Dữ liệu seed từ vựng tiếng Anh IELTS (100 từ, 7 chủ đề) từ frontend/src/data/ieltsFlashcards.js.
///
/// Mapping:
/// - IELTS -> LanguageId = 1 (EN), Level: beginner=10, intermediate=11, advanced=12, expert=13
/// </summary>
public static class VocabularySeedData
{
    public static Vocabulary[] GetAll() => IeltsVocabulary.ToArray();

    private static int IeltsLevelId(string? level) => level switch
    {
        "beginner" => 10,
        "intermediate" => 11,
        "advanced" => 12,
        "expert" => 13,
        _ => 11
    };

    private static IEnumerable<Vocabulary> IeltsVocabulary =>
    [
        mapIelts(1, "curriculum", "/kəˈrɪkjələm/", "chương trình giảng dạy", "The school has a diverse curriculum.", "intermediate", "education"),
        mapIelts(2, "assignment", "/əˈsaɪnmənt/", "bài tập", "I need to finish my assignment by Friday.", "beginner", "education"),
        mapIelts(3, "dissertation", "/ˌdɪsərˈteɪʃn/", "luận văn", "She is writing her PhD dissertation.", "advanced", "education"),
        mapIelts(4, "scholarship", "/ˈskɑːlərʃɪp/", "học bổng", "He received a full scholarship to university.", "intermediate", "education"),
        mapIelts(5, "tuition", "/tuˈɪʃn/", "học phí", "The tuition fees are quite expensive.", "intermediate", "education"),
        mapIelts(6, "enroll", "/ɪnˈroʊl/", "ghi danh", "Students can enroll online.", "intermediate", "education"),
        mapIelts(7, "graduate", "/ˈɡrædʒuət/", "tốt nghiệp", "She will graduate next year.", "beginner", "education"),
        mapIelts(8, "undergraduate", "/ˌʌndərˈɡrædʒuət/", "sinh viên đại học", "He is an undergraduate student.", "intermediate", "education"),
        mapIelts(9, "postgraduate", "/ˌpoʊstˈɡrædʒuət/", "sau đại học", "She is doing postgraduate studies.", "intermediate", "education"),
        mapIelts(10, "lecture", "/ˈlektʃər/", "bài giảng", "The lecture was very informative.", "beginner", "education"),
        mapIelts(11, "seminar", "/ˈsemɪnɑːr/", "hội thảo", "We attended a seminar on climate change.", "intermediate", "education"),
        mapIelts(12, "tutorial", "/tuˈtɔːriəl/", "lớp học nhỏ", "The tutorial helped me understand the topic.", "intermediate", "education"),
        mapIelts(13, "plagiarism", "/ˈpleɪdʒərɪzəm/", "đạo văn", "Plagiarism is strictly prohibited.", "advanced", "education"),
        mapIelts(14, "bibliography", "/ˌbɪbliˈɑːɡrəfi/", "thư mục tài liệu", "Include a bibliography at the end.", "advanced", "education"),
        mapIelts(15, "thesis", "/ˈθiːsɪs/", "luận án", "His thesis was on renewable energy.", "advanced", "education"),
        mapIelts(16, "innovation", "/ˌɪnəˈveɪʃn/", "sự đổi mới", "Innovation drives economic growth.", "intermediate", "technology"),
        mapIelts(17, "artificial intelligence", "/ˌɑːrtɪfɪʃl ɪnˈtelɪdʒəns/", "trí tuệ nhân tạo", "AI is transforming many industries.", "advanced", "technology"),
        mapIelts(18, "automation", "/ˌɔːtəˈmeɪʃn/", "tự động hóa", "Automation has increased productivity.", "intermediate", "technology"),
        mapIelts(19, "breakthrough", "/ˈbreɪkθruː/", "đột phá", "Scientists made a major breakthrough.", "intermediate", "technology"),
        mapIelts(20, "cybersecurity", "/ˈsaɪbərsɪkjʊrəti/", "an ninh mạng", "Cybersecurity is increasingly important.", "advanced", "technology"),
        mapIelts(21, "digital", "/ˈdɪdʒɪtl/", "kỹ thuật số", "We live in a digital age.", "beginner", "technology"),
        mapIelts(22, "software", "/ˈsɔːftwer/", "phần mềm", "The software needs updating.", "beginner", "technology"),
        mapIelts(23, "hardware", "/ˈhɑːrdwer/", "phần cứng", "Computer hardware is expensive.", "beginner", "technology"),
        mapIelts(24, "algorithm", "/ˈælɡərɪðəm/", "thuật toán", "The algorithm processes data efficiently.", "advanced", "technology"),
        mapIelts(25, "database", "/ˈdeɪtəbeɪs/", "cơ sở dữ liệu", "Store information in the database.", "intermediate", "technology"),
        mapIelts(26, "interface", "/ˈɪntərfeɪs/", "giao diện", "The user interface is intuitive.", "intermediate", "technology"),
        mapIelts(27, "network", "/ˈnetwɜːrk/", "mạng lưới", "Connect to the wireless network.", "beginner", "technology"),
        mapIelts(28, "virtual", "/ˈvɜːrtʃuəl/", "ảo", "Virtual reality is becoming popular.", "intermediate", "technology"),
        mapIelts(29, "download", "/ˈdaʊnloʊd/", "tải xuống", "Download the app from the store.", "beginner", "technology"),
        mapIelts(30, "upload", "/ˈʌploʊd/", "tải lên", "Upload your documents here.", "beginner", "technology"),
        mapIelts(31, "sustainability", "/səˌsteɪnəˈbɪləti/", "tính bền vững", "Environmental sustainability is crucial.", "advanced", "environment"),
        mapIelts(32, "pollution", "/pəˈluːʃn/", "ô nhiễm", "Air pollution affects health.", "beginner", "environment"),
        mapIelts(33, "renewable", "/rɪˈnuːəbl/", "tái tạo", "Renewable energy sources are important.", "intermediate", "environment"),
        mapIelts(34, "conservation", "/ˌkɑːnsərˈveɪʃn/", "bảo tồn", "Wildlife conservation is essential.", "intermediate", "environment"),
        mapIelts(35, "deforestation", "/diːˌfɔːrɪˈsteɪʃn/", "phá rừng", "Deforestation causes climate change.", "advanced", "environment"),
        mapIelts(36, "ecosystem", "/ˈiːkoʊsɪstəm/", "hệ sinh thái", "Protect the marine ecosystem.", "intermediate", "environment"),
        mapIelts(37, "biodiversity", "/ˌbaɪoʊdaɪˈvɜːrsəti/", "đa dạng sinh học", "Biodiversity is declining rapidly.", "advanced", "environment"),
        mapIelts(38, "emission", "/ɪˈmɪʃn/", "khí thải", "Reduce carbon emissions.", "intermediate", "environment"),
        mapIelts(39, "greenhouse", "/ˈɡriːnhaʊs/", "nhà kính", "Greenhouse gases trap heat.", "intermediate", "environment"),
        mapIelts(40, "recycle", "/ˌriːˈsaɪkl/", "tái chế", "Remember to recycle plastic.", "beginner", "environment"),
        mapIelts(41, "waste", "/weɪst/", "chất thải", "Reduce waste production.", "beginner", "environment"),
        mapIelts(42, "contamination", "/kənˌtæmɪˈneɪʃn/", "sự nhiễm bẩn", "Water contamination is dangerous.", "advanced", "environment"),
        mapIelts(43, "habitat", "/ˈhæbɪtæt/", "môi trường sống", "Protect animal habitats.", "intermediate", "environment"),
        mapIelts(44, "endangered", "/ɪnˈdeɪndʒərd/", "có nguy cơ tuyệt chủng", "Many species are endangered.", "intermediate", "environment"),
        mapIelts(45, "climate", "/ˈklaɪmət/", "khí hậu", "Climate change is accelerating.", "beginner", "environment"),
        mapIelts(46, "nutrition", "/nuˈtrɪʃn/", "dinh dưỡng", "Good nutrition is important.", "intermediate", "health"),
        mapIelts(47, "diagnosis", "/ˌdaɪəɡˈnoʊsɪs/", "chẩn đoán", "The doctor made a diagnosis.", "intermediate", "health"),
        mapIelts(48, "treatment", "/ˈtriːtmənt/", "điều trị", "She is receiving treatment.", "beginner", "health"),
        mapIelts(49, "symptom", "/ˈsɪmptəm/", "triệu chứng", "What are the symptoms?", "intermediate", "health"),
        mapIelts(50, "prevention", "/prɪˈvenʃn/", "phòng ngừa", "Prevention is better than cure.", "intermediate", "health"),
        mapIelts(51, "immune", "/ɪˈmjuːn/", "miễn dịch", "Boost your immune system.", "intermediate", "health"),
        mapIelts(52, "chronic", "/ˈkrɑːnɪk/", "mãn tính", "He has a chronic illness.", "advanced", "health"),
        mapIelts(53, "epidemic", "/ˌepɪˈdemɪk/", "dịch bệnh", "The flu epidemic spread quickly.", "advanced", "health"),
        mapIelts(54, "vaccination", "/ˌvæksɪˈneɪʃn/", "tiêm chủng", "Get your vaccination on time.", "intermediate", "health"),
        mapIelts(55, "prescription", "/prɪˈskrɪpʃn/", "đơn thuốc", "The doctor wrote a prescription.", "intermediate", "health"),
        mapIelts(56, "therapy", "/ˈθerəpi/", "liệu pháp", "Physical therapy helps recovery.", "intermediate", "health"),
        mapIelts(57, "obesity", "/oʊˈbiːsəti/", "béo phì", "Obesity is a growing problem.", "advanced", "health"),
        mapIelts(58, "mental", "/ˈmentl/", "tinh thần", "Mental health is important.", "beginner", "health"),
        mapIelts(59, "physical", "/ˈfɪzɪkl/", "thể chất", "Regular physical exercise is good.", "beginner", "health"),
        mapIelts(60, "wellness", "/ˈwelnəs/", "sức khỏe tốt", "Focus on overall wellness.", "intermediate", "health"),
        mapIelts(61, "entrepreneur", "/ˌɑːntrəprəˈnɜːr/", "doanh nhân", "She is a successful entrepreneur.", "advanced", "business"),
        mapIelts(62, "investment", "/ɪnˈvestmənt/", "đầu tư", "Make a wise investment.", "intermediate", "business"),
        mapIelts(63, "profit", "/ˈprɑːfɪt/", "lợi nhuận", "The company made a profit.", "beginner", "business"),
        mapIelts(64, "revenue", "/ˈrevənuː/", "doanh thu", "Annual revenue increased.", "intermediate", "business"),
        mapIelts(65, "expenditure", "/ɪkˈspendɪtʃər/", "chi tiêu", "Reduce unnecessary expenditure.", "advanced", "business"),
        mapIelts(66, "budget", "/ˈbʌdʒɪt/", "ngân sách", "Plan your budget carefully.", "beginner", "business"),
        mapIelts(67, "inflation", "/ɪnˈfleɪʃn/", "lạm phát", "Inflation is rising.", "intermediate", "business"),
        mapIelts(68, "recession", "/rɪˈseʃn/", "suy thoái", "The economy is in recession.", "advanced", "business"),
        mapIelts(69, "consumer", "/kənˈsuːmər/", "người tiêu dùng", "Consumer demand is high.", "intermediate", "business"),
        mapIelts(70, "market", "/ˈmɑːrkɪt/", "thị trường", "Enter the global market.", "beginner", "business"),
        mapIelts(71, "competition", "/ˌkɑːmpəˈtɪʃn/", "cạnh tranh", "Face strong competition.", "intermediate", "business"),
        mapIelts(72, "strategy", "/ˈstrætədʒi/", "chiến lược", "Develop a marketing strategy.", "intermediate", "business"),
        mapIelts(73, "corporation", "/ˌkɔːrpəˈreɪʃn/", "tập đoàn", "A multinational corporation.", "advanced", "business"),
        mapIelts(74, "stakeholder", "/ˈsteɪkhoʊldər/", "bên liên quan", "Consult all stakeholders.", "advanced", "business"),
        mapIelts(75, "asset", "/ˈæset/", "tài sản", "Manage company assets.", "intermediate", "business"),
        mapIelts(76, "diversity", "/daɪˈvɜːrsəti/", "đa dạng", "Cultural diversity enriches society.", "intermediate", "society"),
        mapIelts(77, "equality", "/iˈkwɑːləti/", "bình đẳng", "Fight for gender equality.", "intermediate", "society"),
        mapIelts(78, "discrimination", "/dɪˌskrɪmɪˈneɪʃn/", "phân biệt đối xử", "Discrimination is illegal.", "advanced", "society"),
        mapIelts(79, "heritage", "/ˈherɪtɪdʒ/", "di sản", "Preserve cultural heritage.", "intermediate", "society"),
        mapIelts(80, "tradition", "/trəˈdɪʃn/", "truyền thống", "Respect local traditions.", "beginner", "society"),
        mapIelts(81, "community", "/kəˈmjuːnəti/", "cộng đồng", "Support your community.", "beginner", "society"),
        mapIelts(82, "integration", "/ˌɪntɪˈɡreɪʃn/", "hội nhập", "Social integration is important.", "advanced", "society"),
        mapIelts(83, "migration", "/maɪˈɡreɪʃn/", "di cư", "Migration patterns are changing.", "intermediate", "society"),
        mapIelts(84, "urbanization", "/ˌɜːrbənəˈzeɪʃn/", "đô thị hóa", "Rapid urbanization causes problems.", "advanced", "society"),
        mapIelts(85, "poverty", "/ˈpɑːvərti/", "nghèo đói", "Reduce poverty levels.", "intermediate", "society"),
        mapIelts(86, "welfare", "/ˈwelfer/", "phúc lợi", "Social welfare programs help.", "intermediate", "society"),
        mapIelts(87, "infrastructure", "/ˈɪnfrəstrʌktʃər/", "cơ sở hạ tầng", "Improve city infrastructure.", "advanced", "society"),
        mapIelts(88, "legislation", "/ˌledʒɪsˈleɪʃn/", "pháp luật", "New legislation was passed.", "advanced", "society"),
        mapIelts(89, "democracy", "/dɪˈmɑːkrəsi/", "dân chủ", "Democracy requires participation.", "intermediate", "society"),
        mapIelts(90, "citizen", "/ˈsɪtɪzn/", "công dân", "Every citizen has rights.", "beginner", "society"),
        mapIelts(91, "articulate", "/ɑːrˈtɪkjuleɪt/", "diễn đạt rõ ràng", "She articulates her ideas well.", "advanced", "communication"),
        mapIelts(92, "persuade", "/pərˈsweɪd/", "thuyết phục", "Try to persuade them.", "intermediate", "communication"),
        mapIelts(93, "negotiate", "/nɪˈɡoʊʃieɪt/", "đàm phán", "Negotiate a better deal.", "intermediate", "communication"),
        mapIelts(94, "collaborate", "/kəˈlæbəreɪt/", "hợp tác", "Collaborate with colleagues.", "intermediate", "communication"),
        mapIelts(95, "convey", "/kənˈveɪ/", "truyền đạt", "Convey your message clearly.", "intermediate", "communication"),
        mapIelts(96, "interpret", "/ɪnˈtɜːrprɪt/", "giải thích", "Interpret the data correctly.", "intermediate", "communication"),
        mapIelts(97, "clarify", "/ˈklærəfaɪ/", "làm rõ", "Please clarify your point.", "intermediate", "communication"),
        mapIelts(98, "emphasize", "/ˈemfəsaɪz/", "nhấn mạnh", "Emphasize the main points.", "intermediate", "communication"),
        mapIelts(99, "summarize", "/ˈsʌməraɪz/", "tóm tắt", "Summarize the article.", "intermediate", "communication"),
        mapIelts(100, "elaborate", "/ɪˈlæbəreɪt/", "trình bày chi tiết", "Could you elaborate on that?", "advanced", "communication"),
    ];

    private static Vocabulary mapIelts(int id, string word, string pronunciation, string meaning, string example, string level, string category) => new()
    {
        LanguageId = 1,
        LevelId = IeltsLevelId(level),
        Word = word,
        Pronunciation = pronunciation,
        Meaning = meaning,
        Example = example,
        Category = category,
    };
}
